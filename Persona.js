/*******************************************/
/*             PERSONA.JS                  */
/*     Datos para PERSONA TEMPLATE         */   
/*          [DIU] UX Toolkit v1.0 2019     */                        
/*          ver 1.2 26/Feb/2022            */
/*******************************************/
    
/****  README:       */
/****  Modifica los datos para las Personas      */
/****  v.1.1 Incluye nombre de tu grupo de prácticas (Grupo.ID), curso académico y enlace a github ***/
/****  Las imagenes para  'Photo'  están en carpeta ./photos **/
/****  Si se usan nuevas imágenes se deben añadir a esa carpeta **/
/****  Los valores de rating están entre 1..5 **/
/****  recursos de imágenes:  https://www.vectorstock.com/royalty-free-vectors/vectors-by_zdeneksasek ***/



angular.module("angular", [])
	.controller("controller", ["$scope", function($scope) { 
        $scope.Grupo_ID ="DIU1.ABCDEF";
        $scope.Curso ="2026/27";
        $scope.Github_ID ="https://github.com/ramirezrafael15/DIW";
        
		$scope.PersonaIndex = 0;
		$scope.Personas = [
			{		
                
                
                /*************************************/
                /**** PRIMERA PERSONA          *******/
                /*** Cambiar datos             *******/
                /*************************************/
                
                
				Id: 0,
				Name: "Paco González Ruiz",
				Photo: "man.png",
				Quote: "Yo llevo el mar en la sangre, por algo me llaman El mareas",
				Age: 25,
				Occupation: "Dueño de diversas tiendas de Dropshipping",
				Family: "Lleva 4 años con su novia",
				Location: "Granada (Torrenueva)",
				Character: "Es tranquilo, familiar, social y cuando se enfada se cierra a hablar con los demás",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs  Extrov/activo ", Value: 4 },
					{ Name: "Realista/práctico  Vs    Intuición/imaginativo", Value: 2 },
					{ Name: "Racional/analitico  Vs   Emocional/impulsivo", Value: 1 },
					{ Name: "Flemático/apático  Vs   Colérico/visceral", Value: 2 }
				], 
				Goals: ["Ver rápido el precio por persona y las fechas libres", "Reservar un paseo en barco para un grupo grande con una sorpresa (decoración, música, tarta)", "Reservar y pagar la señal desde el móvil de forma rápida"],				
				Frustrations: ["No encontrar fechas libres para el día que quiere porque hay muchas reservas", "Que tarden en contestar sus dudas, porque tiene prisa y quiere cerrar la reserva ya", "No tener claro qué incluye cada pack ni cuánto cuesta por persona", "Que la web no se vea bien en el móvil o haya que rellenar mucho"],				
				Bio: "Paco es de Cádiz y desde pequeño navegaba con su abuelo, por eso le llaman El mareas. Vino a Granada para llevar los negocios que mantiene hoy junto a su socio Tomás. Hace poco le ha surgido una oportunidad de trabajo en Dubái, donde tiene un posible comprador para una de sus muchas tiendas. En Granada ha hecho buenos amigos, ha conocido a su pareja y suelen reunirse para cumpleaños y organizar viajes. Está agotado de trabajar y quiere sorprender a su novia por su cumpleaños con un paseo en barco con sus amigos.",
				Tech: [
					{ Name: "Marketing digital / Ads", Value: 5 },
					{ Name: "Gestión de tiendas online", Value: 5 },
					{ Name: "Mobile", Value: 4 },
					{ Name: "RRSS", Value: 5 }
				],
                Contextos: "Lleva un tiempo agotado de trabajar y quiere desconectar. Quiere sorprender a su novia por su cumpleaños con un paseo en barco con sus amigos.",  
				PreferredChannels: [
					{ Name: "Online & Social Media", Value: 5 },
					{ Name: "Influencers", Value: 4 },
					{ Name: "Persona confianza (amigos, boca a boca)", Value: 4 },
					{ Name: "Recomendaciones & sugerencias", Value: 3 }
				]
			},
			{	
                
                /*************************************/
                /**** SEGUNDA PERSONA          *******/
                /*** Cambiar datos             *******/
                /*************************************/
                
                
				Id: 1,
				Name: "Luisa Márquez Martín",
				Photo: "woman.png",
				Quote: "Si no me da confianza, no reservo",
				Age: 47,
				Occupation: "Empresaria inmobiliaria con pisos en alquiler en España",
				Family: "Tiene a su madre, sus dos hermanos, su marido y sus dos hijos",
				Location: "Nueva York",
				Character: "Fuerte, desconfiada y poco sociable.",
				PersonalityTraits: [
					{ Name: "Introvertido/reservado Vs  Extrov/activo ", Value: 2 },
					{ Name: "Realista/práctico  Vs    Intuición/imaginativo", Value: 3 },
					{ Name: "Racional/analitico  Vs   Emocional/impulsivo", Value: 2 },
					{ Name: "Flemático/apático  Vs   Colérico/visceral", Value: 2 }
				], 
				Goals: ["Alquilar un yate de lujo con patrón para ir solo con su marido", "Ver claro el precio, la duración y los servicios incluidos antes de reservar", "Reservar y pagar desde la web con Apple Pay"],
				Frustrations: ["Que la información del yate, el precio o los servicios esté equivocada", "Que el formulario de reserva sea largo o confuso", "No poder pagar de forma segura con Apple Pay", "Encontrar malas opiniones o noticias sobre la empresa, o no ver reseñas que den confianza"],				
				Bio: "Luisa vive en Nueva York con su marido y sus dos hijos. Tiene pisos alquilados en España y los controla con programas de gestión. Ha viajado con su marido para solucionar un problema de pisos ocupados y, después de semanas de trabajo, está agotada. Quiere alquilar un yate de lujo con patrón para desconectar con él en un ambiente privado y tranquilo. Como es desconfiada, antes de reservar mira bien las opiniones y toda la información de la empresa.",				
				Tech: [
					{ Name: "TIC/Internet", Value: 4 },
					{ Name: "Mobile", Value: 4 },
					{ Name: "RRSS", Value: 3 },
					{ Name: "Software", Value: 4 }
					
				], 
				Contextos: "Está en España con su marido, agotada tras semanas intentando solucionar el problema de sus pisos ocupados. Necesita desconectar y quiere reservar un paseo en yate privado sin complicaciones.",				
				PreferredChannels: [
					{ Name: "Publicidad Tradicional (Ads)", Value: 2 },
					{ Name: "Online & Social Media", Value: 3 },
					{ Name: "Recomendaciones & sugerencias", Value: 4 },
					{ Name: "Persona confianza (amigos, boca a boca)", Value: 5 }
				]
			}
		];
		$scope.model = $scope.Personas[0];

	}])