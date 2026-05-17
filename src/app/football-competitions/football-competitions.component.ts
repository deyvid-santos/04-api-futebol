import { Component, OnInit } from '@angular/core';
import { Competition } from '../types/ApiResponse';

@Component({
  selector: 'app-football-competitions',
  templateUrl: './football-competitions.component.html',
  styleUrls: ['./football-competitions.component.css']
})
export class FootballCompetitionsComponent implements OnInit {

	// Array para armazenar as competições renderizadas na tela
	competitionDetails: Competition[] = [];

	// Array auxiliar para renderizar a quantidade correta de botões (ex: [1, 2, 3, 4])
	totalPages: number[] = [];

	ngOnInit(): void {
		// TODO: Ao inicializar o componente, chame a função para carregar a página 1 automaticamente.
	}

	loadDetailsByPage(pageNumber: number) {
    // TODO: Defina a URL da API concatenando o 'pageNumber' dinamicamente.
    // URL base: https://jsonmock.hackerrank.com/api/football_competitions?page=
    
    // TODO: Use o this.http.get() tipado com a interface <ApiResponse> para fazer a requisição.
    // TODO: Dentro do .subscribe(), atualize o 'this.competitionDetails' com o array retornado (data).
    // TODO: Baseado no campo 'total_pages' retornado, crie um array numérico e atribua ao 'this.totalPages' para gerar os botões.
  }

}
