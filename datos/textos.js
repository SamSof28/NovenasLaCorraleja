// Los textos van entre comillas invertidas ` `. Una línea en blanco separa párrafos.
const NOVENA = {
// Oración de cada día, en orden del 16 al 24
consideraciones: [
`En el principio de los tiempos el Verbo reposaba en el seno de su Padre, en lo más alto de los cielos; allí era la causa, a la par que el modelo, de toda la creación. En esas profundidades de una incalculable eternidad permanecía el Niño de Belén antes de que se dignara bajar a la tierra y tomara visiblemente posesión de la gruta de Belén. Allí es donde debemos buscar sus principios, que jamás han comenzado; de allí debemos datar la genealogía de lo eterno, que no tiene antepasados, y contemplar la vida de complacencia infinita que allí llevaba.

La vida del Verbo eterno en el seno de su Padre era una vida maravillosa y, sin embargo, ¡misterio sublime!, busca otra morada, una mansión creada. No era porque en su mansión eterna faltase algo a su infinita felicidad, sino porque su misericordia infinita anhelaba la redención y la salvación del género humano, que sin Él no podría verificarse. El pecado de Adán había ofendido a Dios y esa ofensa infinita no podía ser condonada sino por los méritos del mismo Dios. La raza de Adán había desobedecido y merecido un castigo eterno; era, pues, necesario para salvarla y satisfacer su culpa que Dios, sin dejar el cielo, tomase la forma del hombre sobre la tierra y con la obediencia a los designios de su Padre expiase aquella desobediencia, ingratitud y rebeldía. Era necesario, en las miras de su amor, que tomase la forma, las debilidades e ignorancias sistemáticas del hombre; que creciese para darle crecimiento espiritual; que sufriese para enseñarle a morir a sus pasiones y a su orgullo. Y por eso el Verbo eterno, ardiendo en deseos de salvar al hombre, resolvió hacerse hombre también y así redimir al culpable.`,
``, // 17
``, // 18
``, // 19
``, // 20
``, // 21
``, // 22
``, // 23
``, // 24
],
todosLosDias: `Benignísimo Dios de infinita caridad, que tanto amasteis a los hombres, que les disteis en vuestro Hijo la prenda de vuestro amor, para que hecho hombre en las entrañas de una Virgen naciese en un pesebre para nuestra salud y remedio; yo, en nombre de todos los mortales, os doy infinitas gracias por tan soberano beneficio. En retorno de él os ofrezco la pobreza, humildad y demás virtudes de vuestro Hijo humanado, suplicándoos por sus divinos méritos, por las incomodidades en que nació y por las tiernas lágrimas que derramó en el pesebre, que dispongáis nuestros corazones con humildad profunda, con amor encendido, con tal desprecio de todo lo terreno, para que Jesús recién nacido tenga en ellos su cuna y more eternamente. Amén.`,
virgen: `Soberana María, que por vuestras grandes virtudes, y especialmente por vuestra humildad, merecisteis que todo un Dios os escogiese por madre suya, os suplico que vos misma preparéis y dispongáis mi alma, y la de todos los que en este tiempo hiciesen esta novena, para el nacimiento espiritual de vuestro adorado Hijo. ¡Oh dulcísima Madre!, comunicadme algo del profundo recogimiento y divina ternura con que lo aguardasteis vos, para que nos hagáis menos indignos de verle, amarle y adorarle por toda la eternidad. Amén.`,
sanJose: `¡Oh santísimo José, esposo de María y padre adoptivo de Jesús! Infinitas gracias doy a Dios porque os escogió para tan soberanos misterios y os adornó con todos los dones proporcionados a tan excelente grandeza. Os ruego, por el amor que tuvisteis al Divino Niño, me abraséis en fervorosos deseos de verle y recibirle sacramentalmente, mientras en su divina esencia le veo y le gozo en el cielo. Amén.`,
ninoJesus: `Acordaos, ¡oh dulcísimo Niño Jesús!, que dijisteis a la venerable Margarita del Santísimo Sacramento, y en persona suya a todos vuestros devotos, estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: «Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado». Llenos de confianza en vos, ¡oh Jesús!, que sois la misma verdad, venimos a exponeros toda nuestra miseria. Ayudadnos a llevar una vida santa para conseguir una eternidad bienaventurada. Concedednos, por los méritos infinitos de vuestra infancia, la gracia de la cual necesitamos tanto. Nos entregamos a vos, ¡oh Niño omnipotente!, seguros de que no quedará frustrada nuestra esperanza, y de que, en virtud de vuestra divina promesa, acogeréis y despacharéis favorablemente nuestra súplica. Amén.`,
gloria: { nombre: "Gloria",
  lector: `Gloria al Padre, y al Hijo, y al Espíritu Santo.`,
  todos: `Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.` },
avemaria: { nombre: "Avemaría",
  lector: `Dios te salve, María, llena eres de gracia, el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.`,
  todos: `Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.` },
padrenuestro: { nombre: "Padrenuestro",
  lector: `Padre nuestro, que estás en el cielo, santificado sea tu nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.`,
  todos: `Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.` },
// Se alternan después de cada gozo
estribillos: [
`Ven, ven, ven, ven a nuestras almas, niñito; ven, ven, ven, ven a nuestras almas, niñito; ven a nuestras almas, no tardes tanto, tanto, no tardes tanto, niñito; ven, ven, ven a Belén, que el niño Jesús ya va a nacer, con María y José y los ángeles también.`,
`Dulce Jesús mío, mi niño adorado, ven a nuestras almas, ven, no tardes tanto; ven, veeeen, ven, no tardes tanto, tanto, no tardes tanto, niñito; ven, ven, ven a Belén, que el niño Jesús ya va a nacer, con María y José y los ángeles también.`,
],
gozos: [
`¡Oh, Sapiencia suma del Dios soberano, que a infantil alcance te rebajas sacro! ¡Oh, Divino Niño, ven para enseñarnos la prudencia que hace verdaderos sabios!`,
`¡Oh, Adonai potente que, a Moisés hablando, de Israel al pueblo diste los mandatos! ¡Ah, ven prontamente para rescatarnos, y que un niño débil muestre fuerte el brazo!`,
`¡Oh, raíz sagrada de Jesé, que en lo alto presentas al orbe tu fragante nardo! Dulcísimo Niño que has sido llamado Lirio de los valles, Bella flor del campo.`,
`¡Llave de David que abre al desterrado las cerradas puertas de regio palacio! ¡Sácanos, oh Niño, con tu blanca mano, de la cárcel triste que labró el pecado!`,
`¡Oh, lumbre de Oriente, sol de eternos rayos, que entre las tinieblas tu esplendor veamos! Niño tan precioso, dicha del cristiano, luzca la sonrisa de tus dulces labios.`,
`¡Espejo sin mancha, santo de los santos, sin igual imagen del Dios soberano! ¡Borra nuestras culpas, salva al desterrado y en forma de niño da al mísero amparo!`,
`¡Rey de las naciones, Emmanuel preclaro, de Israel anhelo, Pastor del rebaño! ¡Niño que apacientas con suave cayado ya la oveja arisca, ya el cordero manso!`,
`¡Ábranse los cielos y llueva de lo alto bienhechor rocío como riego santo! ¡Ven, hermoso Niño; ven, Dios humanado! ¡Luce, Dios estrella! ¡Brota, flor del campo!`,
`¡Ven, que ya María previene sus brazos, do su Niño vean en tiempo cercano! ¡Ven, que ya José, con anhelo sacro, se dispone a hacerse de tu amor sagrario!`,
`¡Del débil auxilio, del doliente amparo, consuelo del triste, luz del desterrado! ¡Vida de mi vida, mi dueño adorado, mi constante amigo, mi divino hermano!`,
`¡Ven ante mis ojos, de ti enamorados! ¡Bese ya tus plantas! ¡Bese ya tus manos! ¡Prosternado en tierra, te tiendo los brazos, y aún más que mis frases, te dice mi llanto!`,
`¡Ven, Salvador nuestro, por quien suspiramos! ¡Ven a nuestras almas! ¡Ven, no tardes tanto!`,
],
// Uno por día, del 16 al 24 (opcional)
villancicos: ["", "", "", "", "", "", "", "", ""],
};
