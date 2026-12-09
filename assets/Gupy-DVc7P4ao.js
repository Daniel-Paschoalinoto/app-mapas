const o={comentario:"A lista é montada pelo script da paginação (Eval), que lê todas as vagas da página 1 no __NEXT_DATA__ e cria <ul id='orion-vagas'>. No Designer o root mostra 0 resultados (a prévia não roda o Eval): é esperado, a prova é a passagem do robô. XPath absoluto, nunca ./a.",xpath:"//ul[@id='orion-vagas']/li"},a={posclick:"",comentario:"Manter o processador padrão do título.",xpath:"//ul[@id='orion-vagas']/li/a",processadores:[{nome:"padraoTitulo",tipo:"",de:"",para:""}]},e={posclick:!0,comentario:"Verificar mais vagas pra ter certeza que é o melhor campo.",xpath:"//h2[contains(text( ),'Responsabilidades e atribuições')]/following-sibling::div[1]",processadores:[{nome:"padraoDescricao",tipo:"",de:"",para:""}]},t={posclick:"",comentario:"Cidade já vem limpa do script (sem SplitFirst '-', que cortaria Embu-Guaçu). Vaga remota vem como 'Trabalho Remoto': trocar pela cidade da empresa (é por empresa, ex.: Campinas, Porto Alegre); sem esse processador se o mapa original não tinha. Em caso de filtro não inserir processador de Trabalho Remoto.",xpath:"//ul[@id='orion-vagas']/li/span[@class='cidade']",processadores:[{nome:"",tipo:"RegexReplace",de:"Trabalho Remoto",para:"São Paulo"},{nome:"",tipo:"RegexReplace",de:"e Remoto",para:""}]},r={posclick:"",comentario:"Não usar: o campo estado foi removido dos mapas Gupy.",xpath:"",processadores:[{nome:"",tipo:"",de:"",para:""}]},i={posclick:"",comentario:"",xpath:"",processadores:[{nome:"",tipo:"",de:"",para:""}]},n={tipo:"href",comentario:"Elemento a, SEM /@href. O link já sai absoluto do script (detalhe com ?jobBoardSource=gupy_public_page). Sem // no fim da URL: o truque não funciona mais.",xpath:"//ul[@id='orion-vagas']/li/a"},s={posclick:"",comentario:"",xpath:"",processadores:[{nome:"",tipo:"",de:"",para:""},{nome:"",tipo:"",de:"",para:""}]},p={tipo:"eval",comentario:"Não clica em próxima página: o script lê TODAS as vagas da página 1 (+2 créditos ScrapingBee por robô por passagem). O campo precisa existir como paginação (Eval). O script não pode ter // (o legado corta). O aviso 'Página 2 igual a uma já lida' no log é o fim esperado.",parametro:"eval",rota_principal:"script",script:`if (!document.getElementById('orion-vagas')) {
  var orionX = new XMLHttpRequest();
  orionX.open('GET', location.href, false);
  orionX.send();
  var orionM = orionX.responseText.match(/<script id="__NEXT_DATA__"[^>]*>([\\s\\S]*?)<\\/script>/);
  if (orionM) {
    var orionBase = new URL(location.href).searchParams.get('url') || location.href;
    var orionLista = document.createElement('ul');
    orionLista.id = 'orion-vagas';
    JSON.parse(orionM[1]).props.pageProps.jobs.forEach(function (v) {
      var e = (v.workplace && v.workplace.address) || {};
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = new URL('/jobs/' + v.id + '?jobBoardSource=gupy_public_page', orionBase).href;
      a.textContent = v.title;
      li.appendChild(a);
      var c = document.createElement('span');
      c.className = 'cidade';
      c.textContent = e.city || ((v.workplace && v.workplace.workplaceType) === 'remote' ? 'Trabalho Remoto' : '');
      li.appendChild(c);
      var u = document.createElement('span');
      u.className = 'uf';
      u.textContent = e.stateShortName || '';
      li.appendChild(u);
      var t = document.createElement('span');
      t.className = 'modelo';
      t.textContent = (v.workplace && v.workplace.workplaceType) || '';
      li.appendChild(t);
      orionLista.appendChild(li);
    });
    document.body.appendChild(orionLista);
  }
}
`},c={posclick:"",comentario:"",xpath:"",processadores:[{nome:"",tipo:"",de:"",para:""},{nome:"",tipo:"",de:"",para:""}]},l={posclick:"",comentario:"",xpath:"",processadores:[{nome:"",tipo:"",de:"",para:""},{nome:"",tipo:"",de:"",para:""}]},d={posclick:"",comentario:"",xpath:"",processadores:[{nome:"",tipo:"",de:"",para:""},{nome:"",tipo:"",de:"",para:""}]},m={root:o,titulo:a,descricao:e,cidade:t,estado:r,tipo:i,url_detalhe:n,salario:s,paginacao:p,total_vagas:c,total_vagas_site:l,total_anuncios_site:d};export{t as cidade,m as default,e as descricao,r as estado,p as paginacao,o as root,s as salario,i as tipo,a as titulo,d as total_anuncios_site,c as total_vagas,l as total_vagas_site,n as url_detalhe};
