import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  fazerLogin(event: Event) {
    event.preventDefault();

    const email = (document.getElementById("email") as HTMLInputElement).value;
    const senha = (document.getElementById("senha") as HTMLInputElement).value;

    const usuarioSalvo = localStorage.getItem(email);

    if (usuarioSalvo) {
      const usuario = JSON.parse(usuarioSalvo);

      if (usuario.senha === senha) {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (posicao) => {
              localStorage.setItem("latitude", String(posicao.coords.latitude));
              localStorage.setItem("longitude", String(posicao.coords.longitude));

              alert("Login realizado!");
              window.location.href = "home.html";
            },
            () => {
              alert("Você precisa ativar a localização para continuar.");
            }
          );
        } else {
          alert("Seu navegador não suporta geolocalização.");
        }
      } else {
        alert("Senha incorreta!");
      }
    } else {
      alert("Usuário não encontrado!");
    }
  }

  irCadastro() {
    window.location.href = "cadastro.html";
  }
}