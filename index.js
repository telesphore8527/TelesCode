showProjects();

/**
 * 
 * GESTION DES EDITEURS AVEC CODEMIRROR
 * 
 */
let htmlEditor = document.getElementById('html');
let cssEditor = document.getElementById('css');
let jsEditor = document.getElementById('js');

/*pour html*/
const editorHtml = CodeMirror.fromTextArea(htmlEditor,{
    lineNumbers: true,
    mode: "htmlmixed",
    theme: "material-darker",
    tabSize: 2,
    indentWithTabs: true,
    smartIndent: true,
    lineWrapping: true,
    matchBrackets: true,
    autoCloseBrackets: true,
    autoCloseTags: true
    
});
/*css*/
const editorCss = CodeMirror.fromTextArea(cssEditor,{
    lineNumbers: true,
    mode: "css",
    theme: "material-darker",
    tabSize: 2,
    indentWithTabs: true,
    smartIndent: true,
    lineWrapping: true,
    matchBrackets: true,
    autoCloseBrackets: true    
});
/*js*/
const editorJs = CodeMirror.fromTextArea(jsEditor,{
    lineNumbers: true,
    mode: "javascript",
    theme: "material-darker",
    tabSize: 2,
    indentWithTabs: true,
    lineWrapping:true,
    autoCloseBrackets: true
});


/**
 * 
 * GESTION DU MENU AMBEURGER
 * 
 */
const menu = document.getElementById('menu');
const aside = document.getElementById('aside');

menu.addEventListener('click',function(){
    aside.classList.toggle('showAside');
      
});
/**
 * 
 * GESTION DE LA SAUVEGARDE D'UN PROJET
 * 
 */

const exitButton = document.getElementById('exit-save-box');
const saveBox = document.getElementById('save-box');
const saveButton = document.querySelectorAll('.save-project');

for(button of saveButton){
    button.addEventListener('click',function(){
        saveBox.classList.add('show-save-box');
        /*effacer le contenu du input text*/
        document.getElementById('project-title').value = "";
        aside.classList.remove('showAside');
        menu.innerHTML = "&#9776";

    });
}

exitButton.addEventListener('click',function(){
    saveBox.classList.remove('show-save-box');
});

//sauvegarder le projet quand on clique sur sauvegarder

document.querySelector('form').addEventListener('submit',(e)=>{
    e.preventDefault();
    let key = document.getElementById('project-title').value;

    let htmlVal = editorHtml.getValue();
    let cssVal = editorCss.getValue();
    let jsVal = editorJs.getValue();
    let notice = document.getElementById('notice');
    if(htmlVal ==='' && cssVal==='' && jsVal===''){
        //message de l'echec du stockage

        notice.innerHTML = "&#10006  erreur de sauvegarde de projet !! le projet est vide...";
        notice.classList.add('error-msg');
        setTimeout(()=>{
            notice.classList.remove('error-msg');
        }, 4000);
        /*fermer le cadre apres l'echec de la sauvegarde*/
        saveBox.classList.remove('show-save-box');
    }else{
        let contain = {
            html: htmlVal,
            css: cssVal,
            js: jsVal
        } 

        //insertion des valeurs
        localStorage.setItem(key, JSON.stringify(contain));

        //message de reussite du stockage

        notice.innerHTML = "&#10003  Sauvegarde reussi !! Votre projet a ete sauvegarde avec succes...";
        notice.classList.add('well-done');
        setTimeout(()=>{
            notice.classList.remove('well-done');
        }, 4000);

        /*fermer le cadre apres la reussite de la sauvegarde*/
        saveBox.classList.remove('show-save-box');
    }
    showProjects();
    
});

/**
 * 
 * GESTION DE L'AFFICHAGE DES PROJETS
 * 
 */

const exitButtonP = document.getElementById('exit-project-box');
const projectBox = document.getElementById('project-box');
const projectButtons = document.querySelectorAll('.project');

for(buttonp of projectButtons){
    buttonp.addEventListener('click',function(){
        projectBox.classList.add('show-project-box');
        aside.classList.remove('showAside');
        menu.innerHTML = "&#9776";

    });
}

exitButtonP.addEventListener('click',function(){
    
    projectBox.classList.remove('show-project-box');
});
/**
 * 
 * RECUPERATON DES DONNEES DU LOCAL STORAGE
 * 
 */

function showProjects(){
    let projectLlist = document.getElementById('project-list');
    let noProject = document.getElementById('no-project');
    /*REINITIALISATION DU BLOCK*/
    projectLlist.querySelectorAll('li').forEach(li=>{
        projectLlist.removeChild(li);
    });

    if(localStorage.length === 0){
        noProject.style.display = 'block';
    }else{
        noProject.style.display = 'none';
        let allKeys = Object.keys(localStorage);
        allKeys.forEach(key=>{
            let newLi = createProject(key);
            projectLlist.appendChild(newLi);
        });
    }
}
/**
 * FONCTION DE CREATION D'UN OBJET PROJET
 */
function createProject(projecTitle){
    let t = projecTitle;
    let li = document.createElement('li');
    let title = document.createElement('p');
    title.textContent = t;
    console.log(t);
    title.className = 'title';


    let buttons = document.createElement('div');
    buttons.className = 'buttons';

    let openButton = document.createElement('button');
    openButton.textContent = 'Ouvrir';
    openButton.className = 'open-project';
    openButton.setAttribute('data-poject-title', t);

    let deleteButton = document.createElement('button');
     deleteButton.className = 'delete-project';
    deleteButton.textContent = 'Supprimer';
    deleteButton.setAttribute('data-project-title', t);

     buttons.appendChild(openButton);
     buttons.appendChild(deleteButton);

    li.appendChild(title);     
    li.appendChild(buttons);
    /**
    * 
    * GESTION DES BOUTONS SUPPRIMER ET OUVRIR DES PROJETS
    * 
    */
    deleteButton.addEventListener('click', ()=>{
        let keyToDelete = deleteButton.dataset.projectTitle;
        localStorage.removeItem(keyToDelete);
        showProjects();
     });
    openButton.addEventListener('click', ()=>{
        let keyToOpen = deleteButton.dataset.projectTitle;

        let htmlContent = JSON.parse(localStorage.getItem(keyToOpen)).html;
        let cssContent = JSON.parse(localStorage.getItem(keyToOpen)).css;
        let jsContent = JSON.parse(localStorage.getItem(keyToOpen)).js;
        editorHtml.setValue(htmlContent);
        editorCss.setValue(cssContent);
        editorJs.setValue(jsContent);
        run();

        /*fermeture du cadre de projets apres l'ouverture d'un projet*/
        projectBox.classList.remove('show-project-box');
     });
    return li;     
}

/**
 * 
 * GESTION DE L'AFFICHAGE Du CADRE A PROPOS DE NOUS
 * 
 */

const exitButtonA = document.getElementById('exit-about-box');
const aboutBox = document.getElementById('about-box');
const aboutButtons = document.querySelectorAll('.about');

for(buttonA of aboutButtons){
    buttonA.addEventListener('click',function(){
        aboutBox.classList.add('show-about-box');
        aside.classList.remove('showAside');
        menu.innerHTML = "&#9776";

    });
}

exitButtonA.addEventListener('click',function(){
    
    aboutBox.classList.remove('show-about-box');
});






/**
 * 
 * GESTION DE L'INTERPRETEUR DE HTML CSS ET JS
 * 
 */

const output = document.getElementById('output');
// const code = document.querySelectorAll('.CodeMirror');
// for(let oneCode of code){
//     oneCode.addEventListener("input",run);
// }
editorHtml.on('change', run);
editorCss.on('change', run);
editorJs.on('change',run);

function run(){
    let html = editorHtml.getValue();
    let css = "<style>" + editorCss.getValue() + "</style>";
    let js = "<script>" + editorJs.getValue() + "<\/script>";

    output.srcdoc = html + css + js;
}


/**stocker
***localStorage.setItem('user',JSON.stringify({name:'tk', age:28}));*/

/***
 * lire les donnees
 * 
 * resultat = JSON.parse(LocalStorage.getItem('user'));
 * 
 * effacer une donnee
 * 
 * localStorage.removeItem('user');
 * 
 * taille
 * 
 * localStorage.length
 * 
 * tout supprimer
 * 
 * localStorage.clear
 * 
 * lister toute les cles
 * 
 * Objet.keys(localStorage).foreach(key=>)
 */
