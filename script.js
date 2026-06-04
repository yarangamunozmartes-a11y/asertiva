// Lógica del simulador de comunicación
        function simular(tipo) {
            const output = document.getElementById('output-box');
            let mensaje = "";
            
            switch(tipo) {
                case 'ventas-error':
                    mensaje = "<strong style='color: var(--accent-danger);'>[ERROR] Ventas dice:</strong> 'Los de logística nunca quieren trabajar, siempre ponen trabas para despachar mis pedidos rápido.'<br><br><em>Impacto: Crea resentimiento, levanta defensas y cierra canales.</em>";
                    break;
                case 'ventas-asertivo':
                    mensaje = "<strong style='color: var(--accent-success);'>[ASERTIVO] Ventas dice:</strong> 'Yo noto que los pedidos ingresados después de las 4 PM sufren demoras [Comportamiento]. Esto afecta mi meta de entregas semanal [Impacto]. Considero que podríamos revisar juntos los horarios de corte de pedidos [Solución].'";
                    break;
                case 'logistica-error':
                    mensaje = "<strong style='color: var(--accent-danger);'>[ERROR] Logística dice:</strong> 'Los de ventas prometen stock como locos sin mirar el sistema, parecen nuevos.'<br><br><em>Impacto: Destruye el trabajo en equipo y genera cuellos de botella por orgullo.</em>";
                    break;
                case 'logistica-asertivo':
                    mensaje = "<strong style='color: var(--accent-success);'>[ASERTIVO] Logística dice:</strong> 'Yo observo que se están cerrando ventas de productos en stock cero [Comportamiento]. Esto genera retrasos de tres días en la carga [Impacto]. Propongo actualizar automáticamente la hoja de stock cada dos horas [Solución].'";
                    break;
            }
            output.innerHTML = mensaje;
        }

        // Lógica para activar el botón antiestrés y el buzón provocador
        document.getElementById('btn-antiestres').addEventListener('click', function() {
            // Mostrar la sección de humor del dedo del medio
            document.getElementById('pantalla-humor').classList.remove('hidden');
            
            // Mostrar dinámicamente el cuadro de críticas inútiles debajo
            document.getElementById('buzon-desahogo').classList.remove('hidden');
            
            // Scroll suave hacia abajo para ver el buzón
            setTimeout(() => {
                document.getElementById('buzon-desahogo').scrollIntoView({ behavior: 'smooth' });
            }, 100);
        });

        // Lógica del botón de enviar al vacío
        function enviarAlVacio() {
            const texto = document.getElementById('textarea-critica').value;
            const msgVoid = document.getElementById('void-message');
            
            if(texto.trim() === "") {
                msgVoid.style.color = "#d63031";
                msgVoid.innerHTML = "¡Tienes que escribir algo para poder ignorarlo con éxito!";
                return;
            }
            
            // Efecto lúdico de eliminación
            msgVoid.style.color = "#00b894";
            msgVoid.innerHTML = "✨ ¡éxito! ¡Tu estrés ha disminuido un 15%!";
            document.getElementById('textarea-critica').value = "";
        }