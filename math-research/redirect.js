// Same path below /noemesis/, with the query and the section anchor.
location.replace('https://kbr.dev' + location.pathname.replace(/^\/math-research(?=\/|$)/, '/noemesis')
  + location.search + location.hash);
