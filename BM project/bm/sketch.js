const translations = {

english:
`Heracles (Hercules in Roman mythology) was the son of Zeus and one of the greatest heroes in Greek mythology. Hera, Zeus’s wife, hated him from birth and eventually drove him into madness, causing him to tragically kill his wife and children. Devastated by what he had done, Heracles sought redemption and was ordered to complete twelve impossible tasks for King Eurystheus, known as the Twelve Labours. One of these labours was defeating the Stymphalian Birds, deadly creatures with sharp metallic feathers and beaks that terrorised the area around Lake Stymphalia. Because the swampy land made it difficult to reach them, the goddess Athena helped Heracles by giving him a bronze rattle to scare the birds into the air, allowing him to shoot them down with arrows and drive the rest away.`,

french:
`Héraclès était le fils de Zeus et l’un des plus grands héros de la mythologie grecque. Héra le détestait depuis sa naissance et le poussa à la folie, provoquant la mort tragique de sa famille. Pour se racheter, il dut accomplir douze travaux impossibles, dont vaincre les oiseaux du lac Stymphale.`,

spanish:
`Heracles era hijo de Zeus y uno de los héroes más grandes de la mitología griega. Hera lo llevó a la locura, causando la muerte de su familia. Para redimirse, tuvo que completar doce trabajos imposibles, incluido derrotar a las aves del Estínfalo.`,

korean:
`헤라클레스는 제우스의 아들이자 그리스 신화에서 가장 위대한 영웅 중 한 명이었습니다. 헤라는 그를 미치게 만들어 가족을 잃게 했고, 그는 속죄를 위해 열두 가지 과업을 수행해야 했습니다. 그중 하나가 스팀팔로스의 새들을 물리치는 것이었습니다.`

};

function changeLanguage(language){

  document.getElementById("storyText").innerText =
  translations[language];

}