import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { FootballCompetitionsComponent } from './football-competitions.component';

describe('FootballCompetitionsComponent', () => {
  let component: FootballCompetitionsComponent;
  let fixture: ComponentFixture<FootballCompetitionsComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], // Obrigatório para interceptar chamadas HTTP
      declarations: [FootballCompetitionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FootballCompetitionsComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    
    // REMOVIDO DAQUI: Não chamamos detectChanges() aqui para ter controle total dentro de cada teste!
  });

  afterEach(() => {
    // Garante que não existem requisições pendentes após cada teste
    httpMock.verify();
  });

  // Função auxiliar para mockar a API
  const flushApiRequest = (page: string, data: any[]) => {
    const req = httpMock.expectOne(`https://jsonmock.hackerrank.com/api/football_competitions?page=${page}`);
    expect(req.request.method).toBe('GET');
    req.flush({
      page: Number(page),
      per_page: 10,
      total: 35,
      total_pages: 4, // Exigirá 4 botões na tela
      data: data
    });
  };

  // Usamos fakeAsync em vez de async
  it('Deve renderizar a tela inicial buscando a página 1 e criando botões e itens da lista', fakeAsync(() => {
    
    fixture.detectChanges(); // Dispara o ngOnInit e a chamada HTTP da página 1

    flushApiRequest('1', [
      { name: "UEFA Champions League", country: "", year: 2011, winner: "Chelsea", runnerup: "Bayern Munich" },
      { name: "English Premier League", country: "England", year: 2011, winner: "Manchester City", runnerup: "Manchester United" }
    ]);

    tick(); // O tick() avança o "relógio" do Jest e resolve o Subscribe da API
    fixture.detectChanges(); // Atualiza o HTML com os novos dados

    // Valida botões
    const pageNumberButtons = fixture.debugElement.query(By.css('[data-test-id="page-number-buttons"]')).nativeElement;
    expect(pageNumberButtons.children.length).toEqual(4);
    expect(pageNumberButtons.children[0].textContent.trim()).toEqual('1');
    expect(pageNumberButtons.children[3].textContent.trim()).toEqual('4');

    // Valida Lista
    const competitions = fixture.debugElement.query(By.css('[data-test-id="football-competitions"]')).nativeElement;
    expect(competitions.children.length).toEqual(2);
    expect(competitions.children[0].textContent.trim()).toEqual('Competition UEFA Champions League won by Chelsea in year 2011');
    expect(competitions.children[1].textContent.trim()).toEqual('Competition English Premier League won by Manchester City in year 2011');
  }));

  it('Deve atualizar a lista corretamente quando o botão da página 2 for clicado', fakeAsync(() => {
    
    fixture.detectChanges(); // Dispara o ngOnInit (página 1)
    flushApiRequest('1', []); // Resolvemos a página 1 vazia só para iniciar a tela
    
    tick();
    fixture.detectChanges();

    const pageNumberButtons = fixture.debugElement.query(By.css('[data-test-id="page-number-buttons"]')).nativeElement;
    
    // Simula o clique no segundo botão (página 2)
    pageNumberButtons.children[1].click();

    // A requisição para a página 2 deve ser disparada após o clique
    flushApiRequest('2', [
      { name: "La Liga", country: "Spain", year: 2011, winner: "Real Madrid", runnerup: "FC Barcelona" },
      { name: "League 1", country: "France", year: 2012, winner: "Paris Saint-Germain", runnerup: "Olympique Marseille" }
    ]);

    tick(); // Resolve a API da página 2
    fixture.detectChanges(); // Atualiza a tela

    // Valida se a lista foi atualizada com os novos dados
    const competitions = fixture.debugElement.query(By.css('[data-test-id="football-competitions"]')).nativeElement;
    expect(competitions.children.length).toEqual(2);
    expect(competitions.children[0].textContent.trim()).toEqual('Competition La Liga won by Real Madrid in year 2011');
    expect(competitions.children[1].textContent.trim()).toEqual('Competition League 1 won by Paris Saint-Germain in year 2012');
  }));
});
