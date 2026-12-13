/*******************************************/
/*             JOURNEY.JS                  */
/*     Datos para USER JOURNEY MAP         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.1 26/Feb/2022            */
/*******************************************/
    
/****  README:       */
/****  v.1.1 Incluye nombre de tu grupo de prácticas (Grupo.ID), curso académico y enlace a github ***/
/****  Modifica los datos para los Journey Map (uno para cada Persona)  */
/****  Usa los 6 pasos y sigue las instrucciones */   
/****  Las imagenes para  'Photo', 'feelX', 'imaX' están en carpeta ./photos **/
/****  Si se usan nuevas imágenes se deben añadir a esa carpeta **/
/****  Los valores de rating están entre 1..5 **/
/****  recursos de imágenes:  https://www.vectorstock.com/royalty-free-vectors/vectors-by_zdeneksasek ***/




angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
		$scope.Grupo_ID ="DIU1.ABCDEF";
        $scope.Curso ="2026/27";
        $scope.Github_ID ="https://github.com/ramirezrafael15/DIW";
        
		$scope.JourneyIndex = 0;
        
        $scope.Journeys = [
			{		
                
                /*************************************/
                /**** PRIMER USER JOURNEY MAP  *******/
                /*** Persona: Paco González Ruiz *****/
                /*************************************/
                
				Id: 0,
				Name: "Paco González Ruiz",
                Photo: "man.png",
    
                /*** PASO #1: INSPIRACION ***/ 
                goal1: "Quiere dar una sorpresa a su novia por su cumpleaños junto con sus amigas y amigos, y piensa en hacerlo en el mar, que es lo que más les gusta",
                touch1: "agenda / grupo de WhatsApp con amigos",
                feel1: "4",
                con1: "Tiene poco tiempo libre por sus tiendas y tiene que cuadrar una fecha en la que puedan ir todos",
                ima1: "cartoon-planning.png",
				
                /*** PASO #2: DECICION ***/ 
                goal2: "Busca por Instagram y TikTok empresas de paseos en barco y mira reseñas y vídeos de otros clientes",
                touch2: "Redes sociales (Instagram / TikTok) y Google",
                feel2: "3",
                con2: "Hay muchas empresas y no todas enseñan precios ni disponibilidad; no sabe cuáles son fiables y pierde tiempo comparando",
                ima2: "cartoon-PCangry.png",
                
                /*** PASO #3: ACTUA ***/ 
                
                goal3: "Se decide por nuestra empresa porque ve contenido atractivo y recomendaciones de otros clientes, y entra en la web para ver los barcos y los precios",
                touch3: "Web de la empresa (móvil)",
                feel3: "4",
                con3: "Quiere ver rápido el precio por persona y las fechas libres; si tiene que rellenar mucho o no se ve bien en el móvil se agobia",
                ima3: "cartoon-phone.png",
                
                /*** PASO #4: OBSERVA ***/ 
                
                goal4: "Contacta para preguntar por la sorpresa (decoración, música, tarta, horarios) y negocia el precio para un grupo grande",
                touch4: "WhatsApp / Instagram de la empresa",
                feel4: "3",
                con4: "Si tardan en contestar se desespera, porque trabaja con prisa y quiere cerrar la reserva ya; no tiene claro qué incluye cada pack",
                ima4: "cartoon-PCtyping.png",
                
                 /*** PASO #5: ANALIZA ***/ 
                
                goal5: "Reserva y paga la señal, y coordina con los amigos para que nadie le cuente nada a su novia",
                touch5: "Web / pago online y WhatsApp con los amigos",
                feel5: "2",
                con5: "Hay amigos que no confirman a tiempo y tiene que ajustar el número de personas; teme perder la señal si cambia la fecha o el tiempo no acompaña",
                ima5: "cartoon-phoning.png",
                
                
                /*** PASO #6: CONCLUSION ***/ 
                
                goal6: "Llega el día, la sorpresa sale bien y disfruta del mar con su novia y sus amigos; después recomienda la empresa en redes",
                touch6: "En el barco (servicio) y redes sociales",
                feel6: "5",
                con6: "Un retraso en el embarque o una mala organización a bordo le estropearía la sorpresa; si todo va bien deja reseña y vuelve a reservar",
                ima6: "cartoon-resting.png",
                
			},
			{	
                /*************************************/
                /**** SEGUNDO USER JOURNEY MAP *******/
                /*** Persona: Luisa Márquez Martín ***/
                /*************************************/
                
				Id: 1,
				Name: "Luisa Márquez Martín",
                Photo: "woman.png",
                
				 /*** PASO #1: INSPIRACION ***/ 
                goal1: "Viaja a España junto a su marido para resolver problemas de pisos ocupados y, tras semanas de trabajo, necesita un plan para relajarse y desconectar",
                touch1: "Redes sociales (anuncio de paseos en barco)",
                feel1: "2",
                con1: "Está agotada y saturada de trabajo; no quiere una actividad que le dé más dolores de cabeza",
                ima1: "cartoon-going.png",
                
                /*** PASO #2: DECICION ***/ 
                goal2: "Ve un anuncio de paseos en barco y busca información de la empresa: barcos, seguridad, opiniones y si tienen una opción lujosa y privada",
                touch2: "Instagram, TikTok y web de la empresa",
                feel2: "3",
                con2: "No se fía de los anuncios y no quiere un paseo masificado con desconocidos",
                ima2: "cartoon-teamthinking.png",
                
                /*** PASO #3: ACTUA ***/ 
                
                goal3: "Compara con las opiniones de otros clientes y consulta con su marido; elige el barco más grande y lujoso de la empresa",
                touch3: "Web (reseñas) y recomendaciones",
                feel3: "4",
                con3: "Si no encuentra reseñas reales ni información clara del barco y la tripulación, duda y puede descartar la empresa",
                ima3: "cartoon-phone.png",
                
                /*** PASO #4: OBSERVA ***/ 
                
                goal4: "Pregunta por la privacidad, el servicio a bordo y el recorrido, y pide un presupuesto personalizado para ella y su marido",
                touch4: "Email, teléfono, WhatsApp de la empresa",
                feel4: "3",
                con4: "Si la atención es lenta o poco profesional, pierde la confianza; no le gusta que le insistan ni que le pidan muchos datos",
                ima4: "cartoon-phone-street.png",
                
                 /*** PASO #5: ANALIZA ***/ 
                
                goal5: "Reserva el barco solo para ella y su marido y revisa condiciones de pago, cancelación y seguro",
                touch5: "Web / pago online",
                feel5: "3",
                con5: "Desconfía de pagar online a una empresa que no conoce; necesita condiciones claras y un pago seguro, y se frustra si el formulario es largo o confuso",
                ima5: "cartoon-phone-sitting.png",

                
                /*** PASO #6: CONCLUSION ***/ 
                
                goal6: "Disfruta del paseo en barco con su marido, desconecta y piensa con claridad en las decisiones de sus negocios",
                touch6: "En el barco (servicio) y reseña en redes",
                feel6: "5",
                con6: "Si hay ruido, otros pasajeros o una tripulación invasiva, se rompe la tranquilidad que buscaba; si todo sale bien, recomienda la empresa a su círculo de confianza",
                ima6: "cartoon-resting.png",
                
                
                
			}
		];
        
		$scope.model = $scope.Journeys[0];

	}])