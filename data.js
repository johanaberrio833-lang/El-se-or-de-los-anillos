// TIERRA MEDIA: datos compartidos por el atlas, la enciclopedia y la aventura.
export const W = 1600, H = 1000;

export const COAST = [[260,120],[380,80],[520,110],[640,70],[800,60],[960,85],[1100,60],[1260,90],[1380,150],[1445,250],[1430,350],[1480,450],[1495,570],[1430,690],[1350,735],[1300,830],[1180,885],[1070,860],[1005,790],[950,752],[925,752],[888,800],[850,885],[740,930],[620,900],[560,820],[470,800],[420,720],[330,690],[250,620],[290,540],[235,460],[180,380],[220,300],[190,210]];
export const ISLES = [[[255,790],[290,770],[345,790],[372,850],[345,900],[290,905],[250,870],[240,825]],[[130,770],[165,745],[195,765],[190,805],[155,825],[125,805]],[[180,880],[205,865],[225,890],[205,915],[178,905]],[[385,930],[410,915],[430,935],[405,955]],[[1475,760],[1510,745],[1530,785],[1500,815],[1470,800]]];
export const RIDGES = [
 {w:62,h:118,p:[[950,120],[985,200],[1022,300],[1052,390],[1040,470],[1062,560]]},
 {w:50,h:92,p:[[1110,190],[1180,255],[1270,275],[1370,320],[1410,430],[1400,550],[1330,610],[1250,620],[1165,602]]},
 {w:44,h:58,p:[[640,235],[735,205],[830,255],[865,330],[850,400]]},
 {w:38,h:42,p:[[255,170],[300,160],[370,140]]},
 {w:30,h:30,p:[[570,745],[640,770],[700,800]]},
 {w:26,h:40,p:[[290,815],[315,850]]},
];
export const RIVERS = [
 {id:'claro',n:'Río Brandivino',p:[[705,352],[640,372],[585,410],[530,440],[470,452],[405,486],[345,492],[290,480],[225,478]]},
 {id:'hebra',n:'Río Bruinen',p:[[700,285],[625,268],[560,235],[490,250],[430,238],[370,275],[300,290],[200,305]]},
 {id:'largo',n:'Río Anduin',p:[[762,385],[745,450],[780,530],[822,600],[860,660],[905,705],[938,760]]},
 {id:'fragua',n:'Río Celebrant',p:[[985,345],[955,420],[920,490],[880,560],[822,600]]},
 {id:'turbio',n:'Río Morgulduin',p:[[1085,640],[1125,690],[1165,735],[1195,800],[1195,895]]},
 {id:'perdido',n:'Río Harnen',dry:1979,p:[[1062,395],[1110,415],[1160,435],[1210,435]]},
];
export const ROADS = [
 {n:'Gran Camino del Este',p:[[318,462],[350,470],[400,478],[470,462],[540,515],[600,560],[720,620]]},
 {n:'Camino de Rivendel',p:[[400,478],[385,400],[345,320],[340,300],[375,250],[415,212]]},
 {n:'Senda de las Montañas Nubladas',p:[[470,462],[520,410],[590,360],[645,325],[700,335],[717,322],[719,300],[732,262]]},
 {n:'Paso del Norte',p:[[700,335],[760,352],[805,352],[880,400],[955,425]]},
 {n:'Camino de Khazad-dûm',p:[[800,525],[880,480],[955,425],[975,360],[985,310],[1012,245]]},
 {n:'Camino de Rohan',p:[[600,560],[640,680],[690,780],[692,880]]},
 {n:'Camino de Gondor',p:[[720,620],[800,700],[860,745],[912,738]]},
 {n:'Vía de los Jinetes',p:[[720,620],[800,525]]},
 {n:'Calzada de Minas Morgul',p:[[912,738],[955,735],[1040,740],[1118,705],[1146,748],[1200,770],[1252,785]]},
 {n:'Camino de Osgiliath',p:[[1040,740],[1060,790],[1068,828]]},
 {n:'Camino de la Puerta Negra',p:[[1118,705],[1108,650],[1112,598],[1150,550],[1215,515],[1190,445],[1270,425]]},
 {n:'Paso de Cirith Ungol',p:[[955,425],[1010,480],[1058,505],[1115,505],[1190,445]]},
 {n:'Camino de Erebor',p:[[1010,256],[1034,240],[1050,170],[1120,130],[1185,140],[1290,130]]},
];

export const REGIONS = [
 {id:'vega',n:'La Comarca',x:420,y:500,lx:420,ly:590,col:'#8fa85a',g:[.41,.47,.23],sc:'Re',d:'Tierra fértil y apacible de los hobbits, entre el río Brandivino y las Quebradas. Sus aldeas viven en paz mientras los montaraces vigilan las fronteras.'},
 {id:'fronda',n:'Lothlórien',x:370,y:225,lx:470,ly:165,col:'#4f7a52',g:[.27,.34,.18],sc:'Mi',d:'El Bosque Dorado de los Elfos, hogar de Galadriel y Celeborn. Sus árboles mellyrn guardan la memoria de los Días Antiguos.'},
 {id:'paramo',n:'Eriador y las Quebradas',x:735,y:320,lx:770,ly:425,col:'#a9a86a',g:[.5,.48,.27],sc:'La',d:'Tierras altas y vientos antiguos donde descansan las ruinas de Arnor y las atalayas de los Dúnedain.'},
 {id:'yunque',n:'Montañas Nubladas',x:1005,y:330,lx:915,ly:200,col:'#8b8f97',g:[.4,.41,.4],sc:'Do',d:'Gran cordillera de roca y nieve bajo la cual se abren los salones enanos de Khazad-dûm (Moria).'},
 {id:'llanos',n:'Rohan',x:690,y:640,lx:690,ly:705,col:'#cfae58',g:[.66,.56,.28],sc:'Sol',d:'Tierra de los Señores de los Caballos. Llanuras doradas recorridas por los jinetes de la Marca.'},
 {id:'nacar',n:'Gondor',x:900,y:800,lx:800,ly:845,col:'#6fa3a0',g:[.5,.56,.34],sc:'Fa',d:'El gran reino de los Hombres del Sur, custodio del Anduin y de la Ciudad Blanca, Minas Tirith.'},
 {id:'cienaga',n:'Ciénaga de los Muertos',x:1190,y:765,lx:1240,ly:705,col:'#5d7f78',g:[.3,.38,.24],sc:'Si',d:'Marismas sombrías al norte de Mordor donde fuegos fatuos engañan a los viajeros.'},
 {id:'salar',n:'Mordor',x:1280,y:435,lx:1300,ly:485,col:'#d9d2c4',g:[.86,.84,.79],sc:'La',d:'La Tierra Oscura, rodeada por montañas de ceniza. Allí se alzan Barad-dûr y el Monte del Destino.'},
 {id:'ventisca',n:'Rhovanion',x:1230,y:145,lx:1290,ly:200,col:'#b9c9cf',g:[.74,.79,.8],sc:'Mi',d:'Tierras frías del noreste, camino a la Montaña Solitaria (Erebor) y al Lago Largo.'},
 {id:'sotavento',n:'Lindon y los Puertos',x:270,y:850,lx:215,ly:945,col:'#79a27a',g:[.36,.5,.25],sc:'Re',d:'Costas del oeste desde donde parten los barcos blancos hacia Valinor.'},
];

export const PLACES = [
 {id:'molino',n:'Hobbiton',t:'aldea',x:470,y:462,r:'vega',y0:1105,p:1,layer:'ciudades',c:'m',d:'Aldea de agujeros hobbit junto al río del Agua. Aquí se alza Bolsón Cerrado, hogar de Bilbo y Frodo Bolsón.',rel:['tilda','berto','campanas-rio','calla-claro']},
 {id:'siete-ojos',n:'Puente del Brandivino',t:'puente',x:402,y:484,r:'vega',y0:1010,p:2,layer:'legendarios',c:'m',d:'Gran puente de piedra en la frontera oriental de La Comarca, paso obligatorio hacia Bree.',rel:['campanas-rio','reparto']},
 {id:'ribalta',n:'Bree',t:'ciudad',x:318,y:462,r:'vega',y0:1180,p:1,layer:'ciudades',c:'m',d:'Pueblo de Hombres y hobbits en el cruce de caminos. Alberga la posada El Póney Pisador.',rel:['liga','desvio']},
 {id:'tetera',n:'El Póney Pisador',t:'posada',x:540,y:515,r:'vega',y0:1702,p:3,layer:'ciudades',c:'m',d:'Famosa posada de Cebadilla Mantecona en Bree. Punto de encuentro de viajeros y montaraces.',rel:['anselmo']},
 {id:'cometas',n:'Colina de las Quebradas',t:'naturaleza',x:378,y:585,r:'vega',y0:0,p:4,layer:'legendarios',c:'m',d:'Lomas verdes al oeste donde aún se sienten ecos de antiguos reyes de Arnor.',rel:['riberenos']},
 {id:'tronco',n:'Caras Galadhon',t:'tronco',x:415,y:212,r:'fronda',y0:380,p:1,layer:'ciudades',c:'m',d:'Ciudad élfica construida en lo alto de los árboles mellyrn de Lothlórien.',rel:['musga','frondarios']},
 {id:'garza-claro',n:'Espejo de Galadriel',t:'claro',x:336,y:300,r:'fronda',y0:0,p:2,layer:'legendarios',c:'e',d:'Jardín sereno donde la Señora de Lórien custodia el espejo de agua que muestra lo que fue, lo que es y lo que podría ser.',rel:['garza','tono-medio']},
 {id:'raiz',n:'Cerin Amroth',t:'arbolazo',x:262,y:215,r:'fronda',y0:0,p:3,layer:'legendarios',c:'l',d:'Colina sagrada en el corazón de Lothlórien cubierta de flores de elanor.',rel:['frondarios']},
 {id:'laguna',n:'Rivendel',t:'laguna',x:738,y:298,r:'paramo',y0:0,p:1,layer:'legendarios',c:'m',d:'Imladris, la Última Morada, fundada por Elrond en un valle escondido bajo las Montañas Nubladas.',rel:['primer-manantial','candelario']},
 {id:'oidores',n:'Amon Sûl',t:'piedras',x:732,y:250,r:'paramo',y0:212,p:2,layer:'legendarios',c:'m',d:'La Cima de los Vientos, antigua torre de vigilancia de Arnor que albergó un palantír.',rel:['oidores-alzados','cuaderno-iria']},
 {id:'refugio',n:'Casa de Elrond',t:'refugio',x:645,y:325,r:'paramo',y0:1389,p:3,layer:'legendarios',c:'m',d:'Salón de estudio y sabiduría donde se convocó el Concilio de Elrond.',rel:['iria','cuaderno-iria']},
 {id:'candelarios',n:'Valles del Bruinen',t:'naturaleza',x:805,y:352,r:'paramo',y0:0,p:4,layer:'legendarios',c:'m',d:'Riberas pedregosas donde crecieron hierbas curativas como la athelas.',rel:['candelario']},
 {id:'martinete',n:'Puerta Oeste de Moria',t:'forja',x:985,y:310,r:'yunque',y0:1240,p:1,layer:'ciudades',c:'m',d:'Las Puertas de Durin, entrada élfica a las grandes minas de Khazad-dûm.',rel:['bruno','canteros','gremio']},
 {id:'galerias',n:'Khazad-dûm',t:'mina',x:1012,y:245,r:'yunque',y0:1262,p:2,layer:'legendarios',c:'m',d:'La mayor de las mansiones enanas, rica en mithril. Allí acecha el Balrog.',rel:['tono-grave','canteros']},
 {id:'colgado',n:'Puente de Khazad-dûm',t:'paso',x:955,y:425,r:'yunque',y0:1655,p:3,layer:'ciudades',c:'m',d:'Estrecho puente de piedra sobre el abismo de Moria donde Gandalf enfrentó al Balrog.',rel:['paz','bruno']},
 {id:'paso-yunque',n:'Paso de Caradhras',t:'paso',x:1058,y:505,r:'yunque',y0:700,p:3,layer:'ciudades',c:'m',d:'Alto paso helado de las Montañas Nubladas, temido por sus tormentas.',rel:['guerra-velas']},
 {id:'velamen',n:'Edoras',t:'velas',x:720,y:620,r:'llanos',y0:980,p:1,layer:'ciudades',c:'e',d:'Capital de Rohan. En su cima brilla Meduseld, el palacio dorado de los reyes.',rel:['zoraida','velanderos']},
 {id:'cruz',n:'Cruce de los Caminos',t:'hito',x:600,y:560,r:'llanos',y0:1652,p:3,layer:'legendarios',c:'m',d:'Monumento en las lindes de Ithilien donde convergen los caminos de Gondor.',rel:['paz','liga']},
 {id:'silbantes',n:'Abismo de Helm',t:'piedras',x:800,y:525,r:'llanos',y0:0,p:2,layer:'legendarios',c:'m',d:'Fortaleza de Cuernavilla excavada en la roca, escenario de la gran batalla de Rohan.',rel:['batalla-silbantes','zoraida']},
 {id:'astillero',n:'Isengard',t:'velas',x:640,y:680,r:'llanos',y0:1530,y1:2090,p:3,layer:'legendarios',c:'m',d:'Círculo amurallado con la torre negra de Orthanc en el centro, bastión de Saruman.',rel:['velanderos','guerra-velas']},
 {id:'albor',n:'Minas Tirith',t:'puerto',x:912,y:738,r:'nacar',y0:820,p:1,layer:'ciudades',c:'m',d:'La Ciudad Blanca, capital de Gondor, alzada en siete niveles de piedra frente a Mordor.',rel:['marina','liga']},
 {id:'faro',n:'Osgiliath',t:'faro',x:1068,y:828,r:'nacar',y0:1120,p:2,layer:'legendarios',c:'m',d:'Antigua capital en ruinas sobre el río Anduin, disputada entre Gondor y Mordor.',rel:['campanas-rio','callados']},
 {id:'almadraba',n:'Dol Amroth',t:'aldea',x:692,y:880,r:'nacar',y0:1010,p:2,layer:'ciudades',c:'m',d:'Principado costero de Gondor, famoso por sus caballeros del Cisne.',rel:['ruta-sal']},
 {id:'palafito',n:'Henneth Annûn',t:'palafito',x:1146,y:752,r:'cienaga',y0:760,p:1,layer:'ciudades',c:'m',d:'Refugio oculto tras una cascada en Ithilien, base de los montaraces de Faramir.',rel:['nela','faroleras']},
 {id:'fatuo',n:'Ciénaga de los Muertos',t:'farolar',x:1252,y:785,r:'cienaga',y0:0,p:2,layer:'legendarios',c:'e',d:'Aguas quietas iluminadas por luces fantasmales. Quien se aparta de la senda se pierde.',rel:['tono-agudo','candil']},
 {id:'sanadora',n:'Casas de Curación',t:'posada',x:1118,y:705,r:'cienaga',y0:2190,p:3,layer:'ciudades',c:'m',d:'Salón de Minas Tirith donde las manos del rey traen alivio contra la Sombra Negra.',rel:['casilda','candelario']},
 {id:'puerta',n:'La Puerta Negra',t:'arco',x:1112,y:598,r:'salar',y0:930,p:2,layer:'legendarios',c:'m',d:'El Morannon, la colosal puerta de hierro que cierra el paso de Cirith Gorgor hacia Mordor.',rel:['hondamar-corona','mudez']},
 {id:'campsal',n:'Cirith Ungol',t:'campamento',x:1215,y:515,r:'salar',y0:2075,p:3,layer:'ciudades',c:'e',d:'Paso alto y oscuro en las montañas de Mordor, custodiado por Ella-Laraña y una torre orca.',rel:['ruta-sal','callados']},
 {id:'muelle',n:'Minas Morgul',t:'muelle',x:1190,y:445,r:'salar',y0:690,p:2,layer:'legendarios',c:'m',d:'Ciudad de brujería iluminada por una luz enfermiza, fortaleza de los Nazgûl.',rel:['mar-dulce','sequia']},
 {id:'hondamar',n:'Monte del Destino',t:'hondamar',x:1270,y:425,r:'salar',y0:640,y1:2061,p:1,ruin:1,layer:'ciudades',c:'m',d:'Orodruin, el volcán de fuego en el corazón de Mordor donde se forjó el Anillo Único.',rel:['oriel','campana-madre','hondamar-corona']},
 {id:'tempano',n:'Erebor',t:'aldea',x:1290,y:130,r:'ventisca',y0:1410,p:1,layer:'ciudades',c:'m',d:'La Montaña Solitaria, reino bajo la montaña de los Enanos y antiguo cubil de Smaug.',rel:['ventisqueros']},
 {id:'observatorio',n:'Barad-dûr',t:'observatorio',x:1185,y:140,r:'ventisca',y0:1511,p:2,layer:'legendarios',c:'m',d:'La Torre Oscura, baluarte de Sauron desde donde vigila la Tierra Media.',rel:['ventisqueros']},
 {id:'caracola',n:'Puertos Grises',t:'puerto',x:322,y:800,r:'sotavento',y0:900,p:1,layer:'ciudades',c:'m',d:'Mithlond, el puerto élfico desde donde zarpan las naves hacia las Tierras Imperecederas.',rel:['marina','sotaventinos']},
 {id:'timonel',n:'Tol Eressëa',t:'naturaleza',x:160,y:785,r:'sotavento',y0:0,p:3,layer:'legendarios',c:'l',d:'La Isla Solitaria más allá del mar, visible solo para quienes tienen permiso de navegar al Oeste.',rel:['sotaventinos']},
];

export const LEMA = {'molino':'aldea de los hobbits','siete-ojos':'frontera de La Comarca','ribalta':'cruce de caminos','tetera':'posada de viajeros','cometas':'colinas antiguas','tronco':'ciudad en los árboles','raiz':'colina dorada','laguna':'refugio élfico','oidores':'torre en ruinas','refugio':'sala del Concilio','candelarios':'tierras de athelas','martinete':'puerta de Moria','galerias':'salones enanos','colgado':'puente sobre el abismo','velamen':'capital de Rohan','cruz':'encrucijada de Gondor','silbantes':'fortaleza de piedra','astillero':'torre de Orthanc','albor':'Ciudad Blanca','faro':'ruinas en el Anduin','almadraba':'principado costero','palafito':'refugio tras la cascada','fatuo':'pantano de luces','sanadora':'salón de curación','puerta':'Morannon','campsal':'torre y paso oscuro','muelle':'ciudad de los Nazgûl','hondamar':'volcán de fuego','tempano':'Montaña Solitaria','observatorio':'Torre Oscura','caracola':'puerto de los Elfos','timonel':'isla del Oeste','garza-claro':'fuente de visiones','paso-yunque':'paso nevado'};
for (const p of PLACES) p.le = LEMA[p.id];

export const PEOPLES = [
 {id:'riberenos',n:'Hobbits',pl:'La Comarca',at:'molino',d:'Gente pequeña, amante de la paz, la buena comida y las historias junto al fuego. Capaces de un valor inesperado.',rel:['molino','ribalta','tilda','berto']},
 {id:'frondarios',n:'Elfos',pl:'Lothlórien',at:'tronco',d:'Los Primeros Nacidos, inmortales y sabios, custodios de los Tres Anillos élficos.',rel:['tronco','raiz','musga']},
 {id:'canteros',n:'Enanos',pl:'Montañas Nubladas',at:'martinete',d:'Pueblo de herreros y mineros creados por Aulë, orgullosos de Khazad-dûm y Erebor.',rel:['martinete','galerias','bruno']},
 {id:'velanderos',n:'Rohirrim',pl:'Rohan',at:'velamen',d:'Jinetes valientes de las llanuras verdes, leales a sus juramentos y a Gondor.',rel:['velamen','astillero','zoraida']},
 {id:'faroleras',n:'Montaraces de Ithilien',pl:'Ithilien',at:'palafito',d:'Hombres de Gondor expertos en el sigilo y la defensa de los pasos hacia Mordor.',rel:['palafito','nela','farol-sal']},
 {id:'sotaventinos',n:'Elfos de Lindon',pl:'Puertos Grises',at:'caracola',d:'Marineros y constructores de naves blancas que aguardan en Mithlond.',rel:['caracola','marina']},
 {id:'ventisqueros',n:'Pueblos del Norte',pl:'Erebor',at:'tempano',d:'Hombres de Valle y Enanos de la Montaña Solitaria, guardianes del noreste.',rel:['tempano','observatorio']},
 {id:'hondamarinos',n:'Orcos y Servidores de Sauron',pl:'Mordor',at:'hondamar',d:'Huestes oscuras reunidas bajo el Ojo sin Párpado en la Tierra Negra.',rel:['hondamar','oriel','campana-madre']},
];

export const PEOPLE = [
 {id:'tilda',n:'Gandalf el Gris',ro:'Istar y guía de la Comunidad',at:'molino',o:[8,-6],d:'Uno de los cinco magos enviados a la Tierra Media. Aconseja a Frodo y dirige la lucha contra Sauron.',rel:['molino','iria','cuaderno']},
 {id:'berto',n:'Samsagaz Gamyi',ro:'Jardinero y amigo fiel',at:'molino',o:[-9,5],d:'Compañero inseparable de Frodo en el camino hacia Mordor.',rel:['molino','marina','carta']},
 {id:'anselmo',n:'Cebadilla Mantecona',ro:'Posadero de Bree',at:'tetera',o:[4,5],d:'Dueño de El Póney Pisador. Buen hombre aunque un poco olvidadizo con las cartas.',rel:['tetera']},
 {id:'musga',n:'Haldir',ro:'Guardián de Lórien',at:'tronco',o:[14,-2],d:'Elfo encargado de vigilar las fronteras del Bosque Dorado.',rel:['tronco','garza']},
 {id:'garza',n:'Galadriel',ro:'Señora de Lothlórien',at:'garza-claro',o:[0,-4],d:'Guardiana del anillo Nenya y de la sabiduría de los Elfos.',rel:['garza-claro','tono-medio','garza-niebla']},
 {id:'bruno',n:'Gimli',ro:'Enano hijo de Glóin',at:'martinete',o:[5,6],d:'Guerrero fiel y miembro de la Comunidad del Anillo, gran amigo de Legolas.',rel:['martinete','galerias','tono-grave']},
 {id:'zoraida',n:'Éowyn',ro:'Dama de Rohan',at:'velamen',o:[7,-5],d:'Sobrina del rey Théoden, valiente guerrera de la Marca.',rel:['velamen','guerra-velas','silbantes']},
 {id:'marina',n:'Aragorn',ro:'Capitán de los Dúnedain',at:'albor',o:[-6,-5],d:'Heredero de Isildur y futuro rey de Gondor y Arnor.',rel:['albor','caracola','berto']},
 {id:'nela',n:'Faramir',ro:'Capitán de Ithilien',at:'palafito',o:[4,-6],d:'Hermano menor de Boromir. Sabio y justo, rechaza el poder del Anillo.',rel:['palafito','fatuo','tono-agudo']},
 {id:'casilda',n:'Ioreth',ro:'Sanadora de Minas Tirith',at:'sanadora',o:[4,5],d:'Conocedora de antiguas leyendas sobre las manos del rey.',rel:['sanadora','callados','candelario']},
 {id:'oriel',n:'Gollum (Sméagol)',ro:'Antiguo portador del Anillo',at:'hondamar',o:[7,5],d:'Criatura consumida por el deseo del Anillo Único durante casi cinco siglos.',rel:['hondamar','campana-madre','primera-calla','sequia']},
 {id:'iria',n:'Elrond',ro:'Señor de Rivendel',at:'refugio',o:[-5,4],hist:1,d:'Medio Elfo que convocó el Concilio donde se decidió destruir el Anillo.',rel:['refugio','viaje-iria','cuaderno-iria','compas']},
 {id:'aldara',n:'Isildur',ro:'Heredero de Elendil',at:'hondamar',o:[-7,-5],hist:1,d:'Cortó el Anillo de la mano de Sauron en la Segunda Edad, pero no pudo destruirlo.',rel:['hondamar-corona','guerra-velas','paz']},
];

export const OBJECTS = [
 {id:'campana-madre',n:'El Anillo Único',at:'hondamar',d:'Forjado por Sauron en el Monte del Destino para gobernar a todos los demás Anillos de Poder.',rel:['hondamar','fundicion','oriel']},
 {id:'campanas-rio',n:'Los Tres Anillos Élficos',at:'siete-ojos',d:'Narya, Nenya y Vilya, entregados a los sabios para preservar la belleza en la Tierra Media.',rel:['campana-madre','reparto','faro','siete-ojos']},
 {id:'tono-grave',n:'Frasco de Mithril',at:'galerias',d:'Reliquia de los salones enanos de Khazad-dûm que resuena ante el peligro.',rel:['galerias','bruno']},
 {id:'tono-medio',n:'Frasco de Galadriel',at:'garza-claro',d:'Guarda la luz de la estrella de Eärendil, esperanza en los lugares oscuros.',rel:['garza-claro','garza']},
 {id:'tono-agudo',n:'Hoja de Athelas',at:'fatuo',d:'Hierba de los reyes capaz de sanar el aliento negro de los Nazgûl.',rel:['fatuo','nela']},
 {id:'cuaderno-iria',n:'Libro Rojo de la Frontera Oeste',at:'refugio',d:'Crónica escrita por Bilbo, Frodo y Sam sobre el viaje y la Guerra del Anillo.',rel:['iria','refugio','oidores','desvio']},
 {id:'compas',n:'Dardo',at:'ribalta',d:'Espada élfica de Gondolin que brilla con luz azul cuando hay orcos cerca.',rel:['iria','ribalta']},
 {id:'farol-sal',n:'Luz de Eärendil',at:'palafito',d:'Luz sagrada que ahuyenta la sombra y las criaturas de Mordor.',rel:['faroleras','mudez']},
 {id:'vela-rasgada',n:'Estandarte de Rohan',at:'velamen',d:'Insignia del caballo blanco sobre fondo verde de los Señores de la Marca.',rel:['zoraida','batalla-silbantes']},
 {id:'cuaderno',n:'Mapa de la Tierra Media',at:'molino',game:1,d:'Cada paso de tu viaje queda registrado en el Atlas.',rel:['tilda']},
 {id:'carta',n:'Carta de Gandalf',at:'molino',game:1,d:'Mensaje urgente para Aragorn en Minas Tirith.',rel:['berto','marina']},
];

export const CREATURES = [
 {id:'mudez',n:'Nazgûl (Espectro del Anillo)',at:'muelle',d:'Nueve reyes humanos esclavizados por sus anillos. Su presencia congela el corazón.',rel:['puerta','farol-sal','callados']},
 {id:'garza-niebla',n:'Gwaihir',at:'garza-claro',d:'Señor de las Águilas, mensajero de los vientos que rescató a Gandalf y a Frodo.',rel:['garza']},
 {id:'roquero',n:'Balrog de Moria',at:'galerias',d:'Demonio de sombra y fuego despertado en las profundidades de Khazad-dûm.',rel:['martinete']},
 {id:'candil',n:'Fuego Fatuo',at:'fatuo',d:'Espíritus luminosos de la Ciénaga de los Muertos que atraen a los incautos.',rel:['faroleras','fatuo']},
 {id:'candelario',n:'Athelas',at:'candelarios',d:'Planta curativa traída de Númenor por los Dúnedain.',rel:['candelarios','laguna','casilda']},
 {id:'veloz',n:'Mearas',at:'silbantes',d:'Caballos nobles de Rohan, veloces como el viento; Sombragrís es su señor.',rel:['velanderos']},
 {id:'callados',n:'Heridos por la Sombra',at:'campsal',d:'Soldados y viajeros alcanzados por el terror de los Nazgûl.',rel:['casilda','mudez','campsal']},
];

export const ERAS = [
 {id:'man',n:'Primera Edad',a:0,b:904,d:'Los Días Antiguos y la lucha contra Morgoth.'},
 {id:'cam',n:'Segunda Edad',a:905,b:1651,d:'Forja de los Anillos de Poder y caída de Númenor.'},
 {id:'cami',n:'Tercera Edad',a:1652,b:2209,d:'Auge de Gondor y el regreso de la Sombra en Mordor.'},
 {id:'sil',n:'Guerra del Anillo',a:2210,b:2231,d:'El portador del Anillo parte de La Comarca hacia el Monte del Destino.'},
];
export const EVENTS = [
 {id:'primer-manantial',n:'Fundación de Rivendel',y:0,at:'laguna',leg:1,d:'Elrond establece Imladris como refugio de sabiduría.',rel:['laguna']},
 {id:'oidores-alzados',n:'Alianza de Amon Sûl',y:212,at:'oidores',d:'Se erige la atalaya en la Cima de los Vientos.',rel:['oidores']},
 {id:'hondamar-fundada',n:'Forja del Anillo Único',y:640,at:'hondamar',d:'Sauron forja el Anillo en secreto en el Monte del Destino.',rel:['hondamar','hondamarinos']},
 {id:'fundicion',n:'La Última Alianza',y:905,at:'hondamar',d:'Elfos y Hombres derrotan a Sauron; Isildur toma el Anillo.',rel:['campana-madre','hondamar']},
 {id:'reparto',n:'Reparto de los Anillos',y:1010,at:'siete-ojos',d:'Tres para los Elfos, siete para los Enanos y nueve para los Hombres.',rel:['campanas-rio','siete-ojos']},
 {id:'martinete-fundada',n:'Auge de Khazad-dûm',y:1240,at:'martinete',d:'Los Enanos tallan los salones de Moria en la roca.',rel:['martinete','canteros']},
 {id:'viaje-iria',n:'Concilio de Elrond',y:1388,at:'refugio',d:'Se decide formar la Comunidad y destruir el Anillo en Mordor.',rel:['iria','refugio','cuaderno-iria']},
 {id:'guerra-velas',n:'Cruce de Caradhras',y:1640,at:'paso-yunque',war:1,d:'La Comunidad intenta cruzar las Montañas Nubladas.',rel:['velanderos','aldara','paso-yunque','hondamar-corona']},
 {id:'batalla-silbantes',n:'Batalla del Abismo de Helm',y:1648,at:'silbantes',war:1,d:'Rohan resiste el asalto de Saruman en Cuernavilla.',rel:['silbantes','zoraida','aldara','vela-rasgada']},
 {id:'paz',n:'Marcha hacia Gondor',y:1652,at:'cruz',d:'Aragorn y los pueblos libres acuden en ayuda de Minas Tirith.',rel:['cruz','liga','aldara']},
 {id:'desvio',n:'Traición de Saruman',y:1979,at:'colgado',d:'El mago blanco busca el Anillo desde Orthanc.',rel:['ribalta','cuaderno-iria','sequia','liga']},
 {id:'sequia',n:'Caída de Minas Ithil',y:1984,at:'muelle',d:'Los Nazgûl toman la ciudad y la llaman Minas Morgul.',rel:['muelle','mar-dulce','desvio']},
 {id:'abandono',n:'Regreso de Sauron',y:2061,at:'hondamar',d:'El Señor Oscuro reconstruye Barad-dûr en Mordor.',rel:['hondamar','hondamarinos']},
 {id:'primera-calla',n:'Batalla de la Puerta Negra',y:2210,at:'puerta',d:'Los capitanes del Oeste distraen al Ojo de Sauron.',rel:['puerta','mudez','oriel']},
 {id:'calla-faro',n:'Batalla de Osgiliath',y:2228,at:'faro',d:'Faramir defiende el paso del río Anduin.',rel:['faro','marina']},
 {id:'calla-claro',n:'Inicio del viaje de Frodo',y:2231,at:'siete-ojos',d:'Comienza tu aventura desde La Comarca.',rel:['molino','siete-ojos','tilda']},
];
export const CONCEPTS = [
 {id:'liga',n:'La Comunidad del Anillo',at:'cruz',d:'Nueve compañeros enviados para ayudar al Portador del Anillo.',rel:['paz','ribalta','albor','desvio']},
 {id:'ruta-sal',n:'El Camino a Mordor',at:'campsal',d:'La senda secreta de Frodo y Sam por Cirith Ungol.',rel:['almadraba','campsal','puerta']},
 {id:'gremio',n:'Reino de Durin',at:'martinete',d:'El antiguo linaje enano de Khazad-dûm y Erebor.',rel:['martinete','canteros']},
 {id:'hondamar-corona',n:'Dominio de Sauron',at:'hondamar',d:'El poder oscuro concentrado en Barad-dûr y el Anillo Único.',rel:['hondamar','aldara','guerra-velas']},
 {id:'mar-dulce',n:'La Sombra del Este',at:'muelle',d:'El avance de Mordor sobre Gondor y las Tierras Libres.',rel:['sequia','hondamar','muelle']},
];

export const REALMS = {
 hond:{n:'Mordor',c:'#3d6f9a'},senor:{n:'Angmar',c:'#3d6f9a'},fro:{n:'Lothlórien',c:'#3f7a4a'},
 clan:{n:'Rohan',c:'#c08a24'},liga:{n:'Gondor',c:'#a13f35'},grem:{n:'Khazad-dûm',c:'#5b5f73'},
 faro:{n:'Ithilien',c:'#2f7a78'},sota:{n:'Lindon',c:'#6c5a96'},comun:{n:'Eriador',c:'#8c8a45'},vent:{n:'Erebor',c:'#6d94a8'},
};
export const REALM_BY_ERA = [
 {salar:'senor',fronda:'fro',cienaga:'faro'},
 {salar:'hond',yunque:'hond',cienaga:'hond',paramo:'hond',vega:'hond',nacar:'hond',ventisca:'hond',fronda:'fro',llanos:'clan',sotavento:'sota'},
 {vega:'liga',nacar:'liga',llanos:'liga',yunque:'grem',fronda:'fro',cienaga:'faro',salar:'hond',ventisca:'vent',paramo:'comun',sotavento:'sota'},
 {vega:'liga',nacar:'liga',llanos:'clan',yunque:'grem',fronda:'fro',cienaga:'faro',ventisca:'vent',paramo:'comun',sotavento:'sota'},
];

export const ROUTES = [
 {id:'r-iria',n:'Viaje de la Comunidad',c:'#8e2f2a',y:'3018–3019 T.E.',who:'iria',d:'La ruta de los nueve compañeros desde Rivendel.',
  s:[{at:'ribalta',y:1388,t:'Reunión en Bree con Trancos (Aragorn).'},{at:'molino',y:1388,t:'Salida de La Comarca hacia el este.'},{via:[520,410]},{at:'refugio',y:1389,t:'El Concilio de Elrond decide destruir el Anillo.'},{at:'laguna',y:1390,t:'Preparativos en Imladris antes de partir.'},{via:[880,400]},{at:'martinete',y:1390,t:'Entrada por las Puertas de Durin hacia Moria.'},{via:[955,425]},{via:[1010,480]},{at:'paso-yunque',y:1390,t:'Paso difícil bajo las cumbres nevadas.'},{via:[1115,505]},{at:'hondamar',y:1391,t:'Destino final: las Grietas del Destino.'}]},
 {id:'r-velas',n:'Marcha de Rohan',c:'#a86a12',y:'3019 T.E.',who:'velanderos',army:1,d:'El recorrido de los Rohirrim hacia el Abismo de Helm.',
  s:[{at:'astillero',y:1640,t:'Saruman prepara sus ejércitos en Isengard.'},{at:'velamen',y:1640,t:'Théoden reúne a los jinetes en Edoras.'},{via:[800,525]},{via:[880,480]},{via:[955,425]},{at:'paso-yunque',y:1641,t:'Avance por los pasos de montaña.'},{via:[1010,480]},{via:[955,425]},{via:[880,480]},{at:'silbantes',y:1648,t:'Batalla decisiva en el Abismo de Helm.'},{via:[720,620]},{at:'cruz',y:1652,t:'Victoria y partida hacia Minas Tirith.'}]},
 {id:'r-sal',n:'Senda de Frodo y Sam',c:'#2e6168',y:'3019 T.E.',who:'callados',d:'El camino secreto hacia el Monte del Destino.',
  s:[{at:'campsal',y:2231,t:'Ascenso peligroso por Cirith Ungol.'},{via:[1150,550]},{at:'puerta',y:2231,t:'Paso cerrado por la Puerta Negra.'},{via:[1108,650]},{at:'sanadora',y:2231,t:'Descanso en las Casas de Curación.'},{via:[1040,740]},{via:[860,745]},{via:[800,700]},{at:'velamen',y:2231,t:'Regreso triunfal por las tierras de los Hombres.'}]},
 {id:'r-oriel',n:'Sombra de Mordor',c:'#5a4a86',y:'3019 T.E.',who:'oriel',spoil:1,d:'Avance de los Nazgûl desde la Tierra Oscura.',
  s:[{at:'hondamar',y:2210,t:'Sauron siente el Anillo y envía a los Nueve.'},{at:'puerta',y:2210,t:'Los jinetes negros cruzan el Morannon.'},{via:[1108,650]},{via:[1040,740]},{at:'faro',y:2228,t:'Cruzan el Anduin por Osgiliath.'},{via:[1040,740]},{at:'albor',y:2229,t:'Asedio sobre Gondor.'},{via:[800,700]},{via:[600,560]},{at:'siete-ojos',y:2231,t:'Llegan a las fronteras de La Comarca.'}]},
];

export const LAYERS = [
 {id:'relieve',n:'Relieve y montañas',d:'Cordilleras, valles y sombras'},{id:'vegetacion',n:'Bosques y vegetación',d:'Lothlórien, Fangorn y valles'},
 {id:'aguas',n:'Ríos y mares',d:'Anduin, Brandivino y costas'},{id:'ciudades',n:'Ciudades y reinos',d:'Aldeas, fortalezas y puertos'},
 {id:'legendarios',n:'Lugares históricos',d:'Ruinas y sitios sagrados'},{id:'caminos',n:'Caminos',d:'Calzadas y sendas antiguas'},
 {id:'reinos',n:'Reinos y fronteras',d:'Según la época elegida'},{id:'historia',n:'Guerras y eventos',d:'Batallas y tratados'},
 {id:'personajes',n:'Personajes',d:'Dónde encontrarlos'},{id:'criaturas',n:'Criaturas',d:'Avistamientos'},
 {id:'artefactos',n:'Anillos y artefactos',d:'Paradero de objetos'},{id:'cuadricula',n:'Cuadrícula',d:'Coordenadas del atlas'},{id:'partida',n:'Mi aventura',d:'Tu rastro y hallazgos'},
];
export const TYPE_N = {aldea:'Aldea',puente:'Puente',ciudad:'Villa',posada:'Posada',naturaleza:'Paraje',tronco:'Ciudad élfica',claro:'Claro',arbolazo:'Colina sagrada',laguna:'Refugio élfico',piedras:'Fortaleza',refugio:'Salón',forja:'Entrada de mina',mina:'Salones enanos',paso:'Paso de montaña',velas:'Capital',hito:'Monumento',puerto:'Ciudad / Puerto',faro:'Ruinas',palafito:'Refugio',farolar:'Ciénaga',arco:'Puerta Negra',campamento:'Torre y paso',muelle:'Ciudad oscura',hondamar:'Volcán',observatorio:'Torre Oscura'};

export const CATS = [
 {id:'lugar',n:'Lugares',one:'Lugar',items:PLACES},{id:'personaje',n:'Personajes',one:'Personaje',items:PEOPLE},{id:'pueblo',n:'Pueblos',one:'Pueblo',items:PEOPLES},
 {id:'objeto',n:'Objetos',one:'Objeto',items:OBJECTS},{id:'criatura',n:'Criaturas',one:'Criatura',items:CREATURES},{id:'evento',n:'Acontecimientos',one:'Acontecimiento',items:EVENTS},
 {id:'concepto',n:'Reinos e ideas',one:'Concepto',items:CONCEPTS},{id:'region',n:'Territorios',one:'Territorio',items:REGIONS},
];
export const ALL = {};
for (const c of CATS) for (const it of c.items) { if (ALL[it.id]) throw Error('id repetido ' + it.id); it.cat = c.id; ALL[it.id] = it; }
export const LINKS = {};
const link = (a, b) => { if (!ALL[a] || !ALL[b]) throw Error('relación rota ' + a + ' → ' + b); (LINKS[a] ||= new Set()).add(b); (LINKS[b] ||= new Set()).add(a); };
for (const id in ALL) { const it = ALL[id]; (it.rel || []).forEach(r => link(id, r)); if (it.at) link(id, it.at); if (it.r) link(id, it.r); }
export const eraOf = y => ERAS.findIndex(e => y <= e.b) < 0 ? 3 : ERAS.findIndex(e => y <= e.b);
export const seaSize = y => y <= 1984 ? 1 : y >= 2061 ? 0 : 1 - (y - 1984) / 77;
