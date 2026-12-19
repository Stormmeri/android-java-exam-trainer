(function(){
"use strict";
const $ = function(id){ return document.getElementById(id); };
const GUIDE = window.ANDROID_GUIDE || {};
const lessons = GUIDE.lessons || [];
const practices = GUIDE.practices || [];
const extraLessons = GUIDE.extras || [];
const examTopicsExtra = GUIDE.examTopics || [];
const examGuide = window.EXAM_GUIDE || [];
const bank = window.EXAM_BANK || [];
const bankTopicIds = new Map();
bank.forEach(function(q){
  if(!bankTopicIds.has(q.category)) bankTopicIds.set(q.category, bankTopicIds.size+1);
  if(!q.topicNo) q.topicNo = bankTopicIds.get(q.category);
});
const categorySelect = document.getElementById("quizCategory");
if(categorySelect){
  categorySelect.innerHTML = "";
  [["all","Все разделы"]].concat([...new Set(bank.map(q=>q.category))].sort().map(c=>[c,c])).forEach(function(pair){
    const option=document.createElement("option");option.value=pair[0];option.textContent=pair[1];categorySelect.appendChild(option);
  });
}
const HISTORY_KEY = "androidJavaExamV3History";
let currentArea = "study";
let studyFilter = "all";
let studySearchValue = "";
let selectedStudyId = "";
let studyTab = "theory";
let selectedPracticeId = "";
let practiceFilter = "all";
let practiceTab = "task";
let quizMode = "practice";
let quizAttempt = null;

function el(tag, className, text){
  const n = document.createElement(tag);
  if(className) n.className = className;
  if(text !== undefined && text !== null) n.textContent = String(text);
  return n;
}
function appendText(parent, tag, className, text){
  const n = el(tag, className, text);
  parent.appendChild(n);
  return n;
}
function addHeading(parent, text, level){
  return appendText(parent, level || "h2", "", text);
}
function addParagraph(parent, text, className){
  if(!text) return null;
  return appendText(parent, "p", className || "", text);
}
function addList(parent, items, ordered){
  if(!items || !items.length) return;
  const list = el(ordered ? "ol" : "ul");
  items.forEach(function(value){
    const li = el("li", "", typeof value === "string" ? value : "");
    if(typeof value !== "string" && value){
      if(value.title) appendText(li,"strong","",value.title+" ");
      if(value.text) appendText(li,"span","",value.text);
    }
    list.appendChild(li);
  });
  parent.appendChild(list);
}
function addNote(parent, label, text, className){
  if(!text) return;
  const box = el("div", className || "intro-note");
  appendText(box,"b","",label);
  appendText(box,"div","",text);
  parent.appendChild(box);
}
function addPointCards(parent, items){
  if(!items || !items.length) return;
  const grid = el("div","point-grid");
  items.forEach(function(item,index){
    const card = el("div","point-card");
    appendText(card,"strong","", "Пункт "+(index+1));
    appendText(card,"p","",item);
    grid.appendChild(card);
  });
  parent.appendChild(grid);
}
function addCode(parent, source, caption, notes){
  if(!source) return;
  const codeText = Array.isArray(source) ? source.join("\n") : String(source);
  const panel = el("div","code-panel");
  const top = el("div","code-top");
  appendText(top,"span","",caption || "Пример кода");
  const copy = el("button","code-copy","Копировать");
  copy.type = "button";
  copy.addEventListener("click",function(){
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(codeText).then(function(){
        copy.textContent = "Скопировано";
        window.setTimeout(function(){copy.textContent="Копировать";},1300);
      }).catch(function(){copy.textContent="Выдели код вручную";});
    }else{
      copy.textContent = "Выдели код вручную";
    }
  });
  top.appendChild(copy);
  const pre = el("pre");
  const code = el("code","",codeText);
  pre.appendChild(code);
  panel.append(top,pre);
  parent.appendChild(panel);
  if(notes && notes.length){
    appendText(parent,"p","code-help","Что важно в примере:");
    addList(parent,notes,false);
  }
}
function addSection(parent,title,content){
  if(content === undefined || content === null || content === "") return;
  addHeading(parent,title,"h2");
  if(Array.isArray(content)) addList(parent,content,true);
  else addParagraph(parent,content);
}
function getBase(id){
  return lessons.find(function(x){return x.id===id;}) ||
    examTopicsExtra.find(function(x){return x.id===id;}) ||
    extraLessons.find(function(x){return x.id===id;}) || null;
}
function readHistory(){
  try{
    const v = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  }catch(e){ return []; }
}
function writeHistory(v){
  try{localStorage.setItem(HISTORY_KEY,JSON.stringify(v.slice(-60)));}
  catch(e){ console.warn("Не удалось сохранить историю",e); }
}
function shuffle(source){
  const result = source.slice();
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    const temp=result[i];result[i]=result[j];result[j]=temp;
  }
  return result;
}
function setArea(name){
  currentArea = name;
  document.querySelectorAll(".area").forEach(function(section){
    section.classList.toggle("active",section.id==="area-"+name);
  });
  document.querySelectorAll(".main-tab").forEach(function(button){
    button.setAttribute("aria-selected",String(button.dataset.area===name));
  });
  const labels = {
    study:["Материалы курса","Справочник"],
    practice:["Практикум","Практические работы"],
    test:["Проверка знаний","Тестирование"],
    progress:["Статистика","Мой прогресс"]
  };
  $("currentSectionLabel").textContent=labels[name][0];
  $("currentItemLabel").textContent=labels[name][1];
  if(name==="progress") renderProgress();
  if(name==="practice" && !selectedPracticeId && practices.length) openPractice(practices[0].id);
  window.scrollTo({top:0,behavior:"auto"});
}
document.querySelectorAll(".main-tab").forEach(function(button){
  button.addEventListener("click",function(){setArea(button.dataset.area);});
});

/* ------------------ MATERIAL INDEX ------------------ */
const studyItems = [];
examGuide.forEach(function(x){
  studyItems.push({
    id:x.id, title:String(x.number)+". "+x.title, group:x.group,
    kind:"exam", data:x, base:getBase(x.ref)
  });
});
lessons.forEach(function(x){
  studyItems.push({id:x.id,title:x.title,group:x.group||"Лекции курса",kind:"lesson",data:x,base:x});
});
extraLessons.forEach(function(x){
  studyItems.push({id:x.id,title:x.title,group:x.group||"Дополнительные лекции Moodle",kind:"moodle",data:x,base:x});
});
examTopicsExtra.forEach(function(x){
  studyItems.push({id:x.id,title:x.title,group:x.group||"Дополнительные темы к экзамену",kind:"extra",data:x,base:x});
});
if(GUIDE.project){
  studyItems.push({id:"course-project",title:GUIDE.project.title||"Экзаменационный проект PlantCare",group:"Большое практическое задание",kind:"project",data:GUIDE.project,base:GUIDE.project});
}
studyItems.push({id:"glossary",title:"Словарь терминов",group:"Справочные материалы",kind:"glossary",data:{title:"Словарь терминов"},base:null});

function kindLabel(item){
  if(item.kind==="exam")return "ВОПРОС ЭКЗАМЕНА · "+item.data.number+" ИЗ 50";
  if(item.kind==="lesson")return "ЛЕКЦИЯ КУРСА";
  if(item.kind==="moodle")return "ДОПОЛНИТЕЛЬНАЯ ЛЕКЦИЯ MOODLE";
  if(item.kind==="extra")return "ДОПОЛНИТЕЛЬНАЯ ТЕМА";
  if(item.kind==="project")return "ПРАКТИЧЕСКОЕ ЗАДАНИЕ";
  return "СЛОВАРЬ";
}
function studyMatches(item){
  const typeOK = studyFilter==="all" ||
    (studyFilter==="exam" && item.kind==="exam") ||
    (studyFilter==="lesson" && item.kind==="lesson") ||
    (studyFilter==="extra" && (item.kind==="extra"||item.kind==="moodle"||item.kind==="project"||item.kind==="glossary"));
  if(!typeOK) return false;
  if(!studySearchValue) return true;
  return (item.title+" "+item.group+" "+JSON.stringify(item.data)+" "+JSON.stringify(item.base)).toLowerCase().includes(studySearchValue);
}
function visibleStudyItems(){
  return studyItems.filter(studyMatches);
}
function renderStudyTree(){
  const root=$("studyTree");
  root.innerHTML="";
  const visible=visibleStudyItems();
  const groups=new Map();
  visible.forEach(function(item){
    if(!groups.has(item.group))groups.set(item.group,[]);
    groups.get(item.group).push(item);
  });
  groups.forEach(function(items,groupName){
    const group=el("div","tree-group");
    appendText(group,"div","tree-group-label",groupName);
    items.forEach(function(item){
      const button=el("button","tree-item"+(selectedStudyId===item.id?" active":"" ));
      button.type="button";
      const num=el("span","tree-no");
      if(item.kind==="exam")num.textContent=String(item.data.number).padStart(2,"0");
      else if(item.kind==="lesson")num.textContent=item.data.id.replace("l","");
      else num.textContent="›";
      const label=el("span","",item.title.replace(/^(Лекция \d+\.\s*)/,""));
      button.append(num,label);
      button.addEventListener("click",function(){openStudy(item.id);});
      group.appendChild(button);
    });
    root.appendChild(group);
  });
  if(!visible.length)appendText(root,"p","notice","По этому запросу ничего не найдено.");
}
function openStudy(id){
  const item=studyItems.find(function(x){return x.id===id;});
  if(!item)return;
  selectedStudyId=id;
  studyTab="theory";
  renderStudyTree();
  renderStudyPage(item);
  $("currentItemLabel").textContent=item.title;
}
function renderStudyPage(item){
  const root=$("studyContent");
  root.innerHTML="";
  const base=item.base;
  const data=item.data;
  const head=el("div","content-head");
  const crumbs=el("div","crumbs");
  appendText(crumbs,"span","kind",kindLabel(item));
  appendText(crumbs,"span","","·");
  appendText(crumbs,"span","",item.group);
  head.appendChild(crumbs);
  appendText(head,"h1","",item.title);
  const leadText = item.kind==="exam" ? ((data.detail.match(/^.*?[.!?](?=\s+[А-ЯЁA-Z])/u) || [data.detail])[0]) :
    (data.simple || data.goal || data.description || "Материал учебного курса.");
  appendText(head,"p","lead",leadText);
  const meta=el("div","content-meta");
  if(item.kind==="exam" && base) appendText(meta,"span","meta-pill","Связано: "+base.title);
  if(item.kind==="lesson")appendText(meta,"span","meta-pill","Основная программа · "+lessons.length+" лекций");
  if(item.kind==="exam")appendText(meta,"span","meta-pill","Формат: теория + устный ответ + мини-задание");
  head.appendChild(meta);
  root.appendChild(head);
  const tabs=el("nav","article-tabs");
  const tabNames=[
    ["theory","Теория"],
    ["studio","В Android Studio"],
    ["code","Java / XML"],
    ["review","Повторить"]
  ];
  tabNames.forEach(function(tab){
    const button=el("button","article-tab",tab[1]);
    button.type="button";
    button.setAttribute("aria-selected",String(studyTab===tab[0]));
    button.addEventListener("click",function(){
      studyTab=tab[0];
      root.querySelectorAll(".article-tab").forEach(function(b){b.setAttribute("aria-selected",String(b===button));});
      renderStudyPane(item);
    });
    tabs.appendChild(button);
  });
  root.appendChild(tabs);
  const pane=el("div","article-body");
  pane.id="studyPane";
  root.appendChild(pane);
  renderStudyPane(item);
  const footer=el("div","article-footer");
  const idx=studyItems.findIndex(function(x){return x.id===item.id;});
  const visible=visibleStudyItems();
  const currentVisibleIndex=visible.findIndex(function(x){return x.id===item.id;});
  const previous=el("button","minor-button","← Предыдущий материал");
  const next=el("button","minor-button","Следующий материал →");
  previous.disabled=currentVisibleIndex<=0;
  next.disabled=currentVisibleIndex<0||currentVisibleIndex>=visible.length-1;
  previous.addEventListener("click",function(){if(currentVisibleIndex>0)openStudy(visible[currentVisibleIndex-1].id);});
  next.addEventListener("click",function(){if(currentVisibleIndex>=0&&currentVisibleIndex<visible.length-1)openStudy(visible[currentVisibleIndex+1].id);});
  footer.append(previous,next);
  root.appendChild(footer);
}
function renderGlossaryPane(parent){
  addHeading(parent,"Основные понятия","h2");
  addParagraph(parent,"Краткие определения для повторения. Ищи термин в оглавлении или используй поиск по всему справочнику.");
  const search=el("input");
  search.type="search";
  search.placeholder="Поиск по терминам";
  search.style.width="100%";
  search.style.padding="10px";
  search.style.border="1px solid var(--line)";
  search.style.borderRadius="8px";
  const list=el("div","point-grid");
  const draw=function(){
    list.innerHTML="";
    (GUIDE.glossary||[]).filter(function(row){
      return !search.value || (row[0]+" "+row[1]).toLowerCase().includes(search.value.toLowerCase());
    }).forEach(function(row){
      const card=el("div","point-card");
      appendText(card,"strong","",row[0]);
      appendText(card,"p","",row[1]);
      list.appendChild(card);
    });
  };
  search.addEventListener("input",draw);
  parent.append(search,list);
  draw();
}
function renderStudyPane(item){
  const pane=$("studyPane");
  pane.innerHTML="";
  if(item.kind==="glossary"){renderGlossaryPane(pane);return;}
  const data=item.data, base=item.base;
  const source = base || data;
  if(item.kind==="exam" && studyTab==="theory"){
    addNote(pane,"Суть вопроса",data.detail,"intro-note");
    if(source.detail) addSection(pane,"Дополнительный разбор связанной лекции",source.detail);
    if(source.compare && source.compare.length){
      addHeading(pane,"Не путай похожие понятия","h2");
      addList(pane,source.compare,false);
    }
    if(source.explain && source.explain.length){
      addHeading(pane,"Разбор по частям","h2");
      addPointCards(pane,source.explain);
    }
    return;
  }
  if(studyTab==="theory"){
    if(source.simple)addNote(pane,"Кратко",source.simple,"intro-note");
    if(data.goal)addNote(pane,"Цель материала",data.goal,"practice-note");
    if(source.detail)addSection(pane,"Подробное объяснение",source.detail);
    if(source.core)addSection(pane,"Основная идея",source.core);
    if(source.details)addSection(pane,"Как это работает",source.details);
    if(source.compare && source.compare.length){
      addHeading(pane,"Сравнение и важные различия","h2");
      addList(pane,source.compare,false);
    }
    if(data.explain && data.explain.length)addPointCards(pane,data.explain);
    if(data.caution)addNote(pane,"Важно",data.caution,"warning-note");
    if(source.sourceNote)addNote(pane,"Источник практической работы",source.sourceNote,"practice-note");
    if(source.source)addParagraph(pane,"Источник: "+source.source,"notice");
    return;
  }
  if(studyTab==="studio"){
    addNote(pane,"Правило для практических заданий","Интерфейс создавай через Android Studio: Design → Palette → перетащи элементы на экран → выбери их в Component Tree → задай ID и свойства в Attributes. Java используй для логики и обработки событий.","practice-note");
    if(source.designer && source.designer.length){
      addHeading(pane,"Сборка интерфейса в Design","h2");
      addList(pane,source.designer,true);
    }else if(source.steps && source.steps.length){
      addHeading(pane,"Порядок работы в Android Studio","h2");
      addList(pane,source.steps,true);
    }else{
      addParagraph(pane,"Для этой темы отдельные элементы интерфейса не требуются либо они уже описаны в связанной лекции.");
    }
    if(source.steps && source.designer && source.steps.length){
      addHeading(pane,"Порядок реализации","h2");
      addList(pane,source.steps,true);
    }
    if(item.kind==="exam" && data.task)addNote(pane,"Мини-задание по билету",data.task,"practice-note");
    if(source.exam)addNote(pane,"Что нужно уметь объяснить",source.exam,"exam-answer");
    return;
  }
  if(studyTab==="code"){
    addNote(pane,"Перед чтением кода","Сначала посмотри на XML-макет и проверь ID элементов. Фрагменты ниже предполагают, что нужные View уже добавлены через Design / Palette.","intro-note");
    if(source.code)addCode(pane,source.code,source.codeLabel || "Пример Java / XML",source.lineExplain || source.explain);
    else addParagraph(pane,"Для этой темы отдельный фрагмент кода в материалах не предусмотрен. Открой связанную лекцию: "+(source.title||"")+".");
    if(source.codeNote)addParagraph(pane,source.codeNote,"code-help");
    if(item.kind==="exam")addNote(pane,"Связь с экзаменационной задачей",data.task,"practice-note");
    return;
  }
  if(studyTab==="review"){
    if(item.kind==="exam"){
      addNote(pane,"Вариант устного ответа",data.oral,"exam-answer");
      addNote(pane,"Самостоятельное задание",data.task,"practice-note");
    }else{
      if(source.exam)addNote(pane,"Проверь себя",source.exam,"exam-answer");
      if(source.check)addNote(pane,"Контрольный вопрос",source.check,"practice-note");
    }
    if(source.mistakes && source.mistakes.length){
      addHeading(pane,"Типичные ошибки","h2");
      addList(pane,source.mistakes,false);
    }
    if(source.pitfalls)addSection(pane,"На чём часто ошибаются",source.pitfalls);
    if(source.examAnswer)addNote(pane,"Краткий ответ",source.examAnswer,"exam-answer");
    if(!source.exam && !source.check && !(source.mistakes&&source.mistakes.length) && item.kind!=="exam"){
      addParagraph(pane,"Повтори определение, объясни механизм и попробуй выполнить пример самостоятельно.");
    }
  }
}
$("studyFilters").addEventListener("click",function(event){
  const button=event.target.closest("[data-filter]");
  if(!button)return;
  studyFilter=button.dataset.filter;
  $("studyFilters").querySelectorAll(".filter-chip").forEach(function(b){b.classList.toggle("active",b===button);});
  renderStudyTree();
  const visible=visibleStudyItems();
  if(!visible.some(function(x){return x.id===selectedStudyId;})){
    if(visible.length)openStudy(visible[0].id);
    else $("studyContent").innerHTML='<div class="empty-article">Нет материалов по выбранному фильтру.</div>';
  }else renderStudyTree();
});
$("studySearch").addEventListener("input",function(){
  studySearchValue=this.value.trim().toLowerCase();
  renderStudyTree();
  const visible=visibleStudyItems();
  if(!visible.some(function(x){return x.id===selectedStudyId;})){
    if(visible.length)openStudy(visible[0].id);
    else $("studyContent").innerHTML='<div class="empty-article">Совпадений не найдено. Измени поисковую фразу.</div>';
  }
});
renderStudyTree();
if(studyItems.length)openStudy("exam-1");

/* ------------------ PRACTICAL WORKSPACE ------------------ */
function practiceNumber(item){
  const m=String(item.id||"").match(/^p(\d+)/);
  return m ? m[1] : "Другие";
}
function renderPracticeList(){
  const root=$("practiceList");
  root.innerHTML="";
  const visible=practices.filter(function(item){return practiceFilter==="all"||practiceNumber(item)===practiceFilter;});
  const groups=new Map();
  visible.forEach(function(item){
    const group=practiceNumber(item);
    if(!groups.has(group))groups.set(group,[]);
    groups.get(group).push(item);
  });
  groups.forEach(function(items,num){
    const label=el("div","tree-group-label");
    label.textContent="ПРАКТИКИ "+num;
    root.appendChild(label);
    items.forEach(function(item){
      const button=el("button","practice-item"+(selectedPracticeId===item.id?" active":""));
      button.type="button";
      const title=el("span","",item.title);
      button.appendChild(title);
      if(item.level)appendText(button,"small","",item.level+" уровень");
      button.addEventListener("click",function(){openPractice(item.id);});
      root.appendChild(button);
    });
  });
}
function openPractice(id){
  const item=practices.find(function(x){return x.id===id;});
  if(!item)return;
  selectedPracticeId=id;
  practiceTab="task";
  renderPracticeList();
  renderPracticePage(item);
  $("currentItemLabel").textContent=item.title;
}
function renderPracticePage(item){
  const root=$("practiceContent");
  root.innerHTML="";
  const head=el("div","content-head");
  const crumbs=el("div","crumbs");
  appendText(crumbs,"span","kind","ПРАКТИЧЕСКАЯ РАБОТА");
  appendText(crumbs,"span","","·");
  appendText(crumbs,"span","","Практики "+practiceNumber(item));
  head.appendChild(crumbs);
  appendText(head,"h1","",item.title);
  appendText(head,"p","lead",item.simple || item.goal || "");
  const meta=el("div","content-meta");
  if(item.level)appendText(meta,"span","meta-pill","Уровень: "+item.level);
  if(item.sourceNote)appendText(meta,"span","meta-pill",item.sourceNote);
  head.appendChild(meta);
  root.appendChild(head);
  const tabNav=el("nav","practice-tabs");
  const tabs=[["task","Задание"],["design","Design / Palette"],["steps","Порядок работы"],["code","Код"],["check","Проверка"]];
  tabs.forEach(function(tab){
    const button=el("button","practice-tab",tab[1]);
    button.type="button";
    button.setAttribute("aria-selected",String(practiceTab===tab[0]));
    button.addEventListener("click",function(){
      practiceTab=tab[0];
      root.querySelectorAll(".practice-tab").forEach(function(b){b.setAttribute("aria-selected",String(b===button));});
      renderPracticePane(item);
    });
    tabNav.appendChild(button);
  });
  root.appendChild(tabNav);
  const pane=el("div","practice-pane");
  pane.id="practicePane";
  root.appendChild(pane);
  renderPracticePane(item);
  const control=el("div","practice-controls");
  const idx=practices.findIndex(function(x){return x.id===item.id;});
  const previous=el("button","minor-button","← Предыдущая работа");
  const next=el("button","minor-button","Следующая работа →");
  previous.disabled=idx<=0;next.disabled=idx>=practices.length-1;
  previous.addEventListener("click",function(){if(idx>0)openPractice(practices[idx-1].id);});
  next.addEventListener("click",function(){if(idx<practices.length-1)openPractice(practices[idx+1].id);});
  control.append(previous,next);root.appendChild(control);
}
function renderPracticePane(item){
  const pane=$("practicePane");
  pane.innerHTML="";
  if(practiceTab==="task"){
    addNote(pane,"Кратко",item.simple || item.goal,"intro-note");
    addSection(pane,"Цель работы",item.goal);
    if(item.sourceNote)addNote(pane,"Источник",item.sourceNote,"practice-note");
    addHeading(pane,"Что должно получиться","h2");
    addParagraph(pane,"В конце работы приложение должно выполнять все пункты условия, а результат можно проверить запуском и несколькими тестовыми данными.");
    if(item.check)addNote(pane,"Контрольный вопрос",item.check,"exam-answer");
    return;
  }
  if(practiceTab==="design"){
    addNote(pane,"Сначала интерфейс — мышью","Не создавай кнопки, поля и контейнеры Java-кодом. Открой XML в режиме Design, возьми нужные элементы в Palette, перетащи на экран и задай их ID в Attributes.","practice-note");
    addHeading(pane,"Сборка экрана в Android Studio","h2");
    addList(pane,item.designer && item.designer.length ? item.designer : ["Открой XML-макет в режиме Design.","Перетащи нужные элементы из Palette.","Выдели каждый элемент в Component Tree и назначь ID в Attributes.","Проверь расположение на Preview."],true);
    if(item.goal)addNote(pane,"Сверь интерфейс с условием",item.goal,"intro-note");
    return;
  }
  if(practiceTab==="steps"){
    addHeading(pane,"Выполнение логики по шагам","h2");
    addList(pane,item.steps || [],true);
    if(item.explain && item.explain.length){
      addHeading(pane,"Почему код устроен именно так","h2");
      addPointCards(pane,item.explain);
    }
    if(item.connections && item.connections.length){
      addHeading(pane,"Связь с предыдущими темами","h2");
      addList(pane,item.connections,false);
    }
    return;
  }
  if(practiceTab==="code"){
    addNote(pane,"Перед запуском","Названия ID в примере должны совпадать с теми, которые ты назначил в Attributes. Не копируй код, не проверив имена классов и ресурсов в своём проекте.","intro-note");
    addCode(pane,item.code,"Пример Java / XML / SQL",item.explain);
    if(item.solution)addCode(pane,item.solution,"Вариант решения");
    if(!item.code && !item.solution)addParagraph(pane,"В этой работе основное внимание удели шагам реализации и контрольному списку.");
    return;
  }
  if(practiceTab==="check"){
    addHeading(pane,"Частые ошибки","h2");
    addList(pane,item.mistakes || [],false);
    addNote(pane,"Самопроверка",item.check || "Запусти приложение и проверь основной сценарий, пустые поля, повторное выполнение действия и сохранение данных.","exam-answer");
    const checklist=el("ul","check-list");
    const checks=[
      "Интерфейс создан через Design / Palette.",
      "Все ID совпадают с теми, что используются в Java.",
      "Проверены пустые поля и некорректный ввод.",
      "Основной сценарий работает после повторного запуска.",
      "Могу объяснить назначение каждого основного метода."
    ];
    checks.forEach(function(text,index){
      const li=el("li");
      const input=el("input");input.type="checkbox";
      input.id="check-"+item.id+"-"+index;
      const label=el("label","",text);label.htmlFor=input.id;
      li.append(input,label);checklist.appendChild(li);
    });
    addHeading(pane,"Контрольный список перед сдачей","h2");
    pane.appendChild(checklist);
  }
}
$("practiceFilters").addEventListener("click",function(event){
  const button=event.target.closest("[data-practice-filter]");
  if(!button)return;
  practiceFilter=button.dataset.practiceFilter;
  $("practiceFilters").querySelectorAll(".filter-chip").forEach(function(b){b.classList.toggle("active",b===button);});
  renderPracticeList();
  const visible=practices.filter(function(item){return practiceFilter==="all"||practiceNumber(item)===practiceFilter;});
  if(visible.length && !visible.some(function(x){return x.id===selectedPracticeId;}))openPractice(visible[0].id);
});
renderPracticeList();

/* ------------------ QUIZ ENGINE ------------------ */
function buildBalancedSlots(count){
  const slots=[];
  for(let i=0;i<count;i++)slots.push(i%4);
  return shuffle(slots);
}
function selectQuizPool(){
  let pool=bank.filter(function(q){
    const cat=$("quizCategory").value;
    const kind=$("quizKind").value;
    return (cat==="all"||q.category===cat) && (kind==="all"||q.type===kind);
  });
  const length=$("quizLength").value;
  if(length!=="all")pool=shuffle(pool).slice(0,Number(length));
  return shuffle(pool);
}
function prepareQuestions(pool){
  const positions=buildBalancedSlots(pool.length);
  return pool.map(function(question,index){
    const correctText=question.options[question.correct];
    const wrong=question.options.filter(function(option,i){return i!==question.correct;});
    const randomWrong=shuffle(wrong);
    const correctIndex=positions[index];
    const options=[];
    let cursor=0;
    for(let i=0;i<4;i++){
      if(i===correctIndex)options.push(correctText);
      else options.push(randomWrong[cursor++]);
    }
    return {
      original:question,
      id:question.id,
      topicNo:question.topicNo,
      category:question.category,
      q:question.q,
      options:options,
      correctIndex:correctIndex,
      explanation:question.explanation,
      type:question.type
    };
  });
}
function startQuiz(overridePool){
  const selected=Array.isArray(overridePool) ? overridePool.slice() : selectQuizPool();
  if(!selected.length){
    $("quizCard").innerHTML='<div class="empty-article">В выбранном разделе нет вопросов.</div>';
    return;
  }
  const questions=prepareQuestions(shuffle(selected));
  quizAttempt={
    questions:questions,
    answers:{},
    index:0,
    mode:quizMode,
    startedAt:new Date().toISOString(),
    saved:false,
    label:overridePool ? "Повтор ошибок" : ($("quizCategory").value==="all" ? "Все разделы" : $("quizCategory").value)
  };
  $("quizSummary").hidden=true;
  renderQuizQuestion();
}
function renderQuizQuestion(){
  const card=$("quizCard");
  if(!quizAttempt || !quizAttempt.questions.length){
    card.innerHTML='<div class="empty-article">Выбери параметры проверки и начни попытку.</div>';
    return;
  }
  const index=quizAttempt.index;
  const q=quizAttempt.questions[index];
  const saved=quizAttempt.answers[q.id];
  card.innerHTML="";
  const top=el("div","quiz-top");
  appendText(top,"span","","Вопрос "+(index+1)+" из "+quizAttempt.questions.length);
  appendText(top,"span","","Отвечено: "+Object.keys(quizAttempt.answers).length);
  card.appendChild(top);
  const progress=el("div","quiz-progress");
  const fill=el("span");
  fill.style.width=(Object.keys(quizAttempt.answers).length/quizAttempt.questions.length*100)+"%";
  progress.appendChild(fill);card.appendChild(progress);
  appendText(card,"div","quiz-category",q.category+" · "+(q.type==="case"?"Сценарий / код":"Теория"));
  appendText(card,"h2","quiz-question",q.q);
  const list=el("div","answer-list");
  q.options.forEach(function(option,i){
    const button=el("button","answer-option");
    button.type="button";
    const letter=el("span","answer-letter",String.fromCharCode(65+i));
    const text=el("span","",option);
    button.append(letter,text);
    if(saved){
      button.disabled=true;
      if(quizAttempt.mode==="practice"){
        if(i===q.correctIndex)button.classList.add("correct");
        if(i===saved.choice && !saved.correct)button.classList.add("wrong");
      }else if(i===saved.choice)button.classList.add("selected");
    }else{
      button.addEventListener("click",function(){chooseQuizAnswer(i);});
    }
    list.appendChild(button);
  });
  card.appendChild(list);
  if(saved && quizAttempt.mode==="practice"){
    const feedback=el("div","answer-feedback "+(saved.correct?"good":"bad"));
    appendText(feedback,"strong","",saved.correct?"Верно":"Неверно. Правильный вариант: "+q.options[q.correctIndex]);
    appendText(feedback,"p","",q.explanation);
    card.appendChild(feedback);
  }
  const controls=el("div","quiz-controls");
  const previous=el("button","minor-button","← Назад");
  previous.disabled=index===0;
  previous.addEventListener("click",function(){quizAttempt.index--;renderQuizQuestion();});
  const right=el("div","right");
  const finish=el("button","minor-button","Завершить");
  finish.addEventListener("click",finishQuiz);
  const next=el("button","primary-button",index===quizAttempt.questions.length-1?"Подвести итог":"Дальше →");
  next.addEventListener("click",function(){
    if(index<quizAttempt.questions.length-1){quizAttempt.index++;renderQuizQuestion();}
    else finishQuiz();
  });
  right.append(finish,next);controls.append(previous,right);card.appendChild(controls);
}
function chooseQuizAnswer(choice){
  if(!quizAttempt)return;
  const q=quizAttempt.questions[quizAttempt.index];
  if(quizAttempt.answers[q.id])return;
  quizAttempt.answers[q.id]={
    choice:choice,
    correct:choice===q.correctIndex,
    question:q.q,
    category:q.category,
    topicNo:q.topicNo,
    correctText:q.options[q.correctIndex],
    explanation:q.explanation
  };
  renderQuizQuestion();
}
function attemptResult(){
  const questions=quizAttempt.questions;
  const answers=quizAttempt.answers;
  const attempted=questions.filter(function(q){return !!answers[q.id];});
  const correct=attempted.filter(function(q){return answers[q.id].correct;});
  const wrong=attempted.filter(function(q){return !answers[q.id].correct;});
  return {
    total:questions.length,
    answered:attempted.length,
    correct:correct.length,
    percent:attempted.length?Math.round(correct.length/attempted.length*100):0,
    wrong:wrong,
    skipped:questions.filter(function(q){return !answers[q.id];}),
    byCategory:aggregateQuiz(questions,"category"),
    byTopic:aggregateQuiz(questions,"topicNo")
  };
}
function aggregateQuiz(questions,field){
  const map=new Map();
  questions.forEach(function(q){
    const a=quizAttempt.answers[q.id];
    const key=field==="topicNo" ? ("Билет "+q.topicNo) : q[field];
    if(!map.has(key))map.set(key,{name:key,total:0,answered:0,correct:0});
    const row=map.get(key);row.total++;
    if(a){row.answered++;if(a.correct)row.correct++;}
  });
  return Array.from(map.values()).filter(function(x){return x.answered>0;}).sort(function(a,b){
    return (a.correct/a.answered)-(b.correct/b.answered);
  });
}
function finishQuiz(){
  if(!quizAttempt || quizAttempt.saved)return;
  const result=attemptResult();
  const attempt={
    date:new Date().toISOString(),
    label:quizAttempt.label,
    mode:quizAttempt.mode,
    total:result.total,
    answered:result.answered,
    correct:result.correct,
    percent:result.percent,
    items:quizAttempt.questions.map(function(q){
      const a=quizAttempt.answers[q.id];
      return {id:q.id,category:q.category,topicNo:q.topicNo,question:q.q,answered:!!a,correct:!!(a&&a.correct)};
    })
  };
  const history=readHistory();history.push(attempt);writeHistory(history);
  quizAttempt.saved=true;
  renderQuizSummary(result);
}
function renderTable(rows,title){
  const wrap=el("div");
  addHeading(wrap,title,"h3");
  const table=el("table","topic-results");
  const thead=el("thead"),trh=el("tr");
  ["Раздел","Верно","Доля"].forEach(function(t){appendText(trh,"th","",t);});
  thead.appendChild(trh);table.appendChild(thead);
  const tbody=el("tbody");
  rows.forEach(function(row){
    const tr=el("tr");
    appendText(tr,"td","",row.name);
    appendText(tr,"td","",row.correct+" / "+row.answered);
    const td=el("td");
    const meter=el("div","mini-meter");
    const bar=el("span");bar.style.width=(row.answered?Math.round(row.correct/row.answered*100):0)+"%";
    meter.appendChild(bar);
    td.appendChild(meter);tr.appendChild(td);tbody.appendChild(tr);
  });
  table.appendChild(tbody);wrap.appendChild(table);return wrap;
}
function renderQuizSummary(result){
  const root=$("quizSummary");
  root.hidden=false;root.innerHTML="";
  const head=el("div","score-main");
  appendText(head,"div","score-number",result.percent+"%");
  const description=el("div","score-text");
  appendText(description,"h2","","Результат попытки");
  appendText(description,"p","",result.correct+" правильных из "+result.answered+" отвеченных. Всего вопросов: "+result.total+".");
  appendText(description,"p","",quizAttempt.mode==="exam"?"В режиме экзамена ответы проверялись только после завершения.":"В режиме тренировки пояснение показывалось после каждого ответа.");
  head.appendChild(description);root.appendChild(head);
  const stats=el("div","score-grid");
  [["Всего",result.total],["Отвечено",result.answered],["Верно",result.correct],["Пропущено",result.total-result.answered]].forEach(function(pair){
    const box=el("div","score-stat");
    appendText(box,"b","",pair[1]);appendText(box,"span","",pair[0]);stats.appendChild(box);
  });
  root.appendChild(stats);
  if(result.byCategory.length)root.appendChild(renderTable(result.byCategory,"Результат по разделам"));
  if(result.byTopic.length>1)root.appendChild(renderTable(result.byTopic,"Результат по экзаменационным билетам"));
  const weak=result.byCategory[0];
  if(weak)addNote(root,"Раздел для повтора","Начни с раздела «"+weak.name+"»: "+weak.correct+" верно из "+weak.answered+".","warning-note");
  addHeading(root,"Ошибки и пояснения","h3");
  if(!result.wrong.length){
    addParagraph(root,"Ошибок нет. Для закрепления пройди ещё одну попытку в экзаменационном режиме.");
  }else{
    const list=el("div","wrong-list");
    result.wrong.forEach(function(q){
      const row=el("div","wrong-item");
      appendText(row,"strong","",q.q);
      appendText(row,"p","", "Правильный вариант: "+q.options[q.correctIndex]+". "+q.explanation);
      list.appendChild(row);
    });
    root.appendChild(list);
  }
  if(result.skipped.length){
    appendText(root,"p","notice","Пропущено вопросов: "+result.skipped.length+". Они не засчитывались как правильные.");
  }
  const actions=el("div","quiz-controls");
  const repeat=el("button","primary-button","Повторить ошибки ("+result.wrong.length+")");
  repeat.disabled=!result.wrong.length;
  repeat.addEventListener("click",function(){
    const pool=result.wrong.map(function(q){return q.original;});
    quizMode="practice";startQuiz(pool);
  });
  const next=el("button","minor-button","Новая попытка");
  next.addEventListener("click",function(){$("quizSummary").hidden=true;startQuiz();});
  actions.append(repeat,next);root.appendChild(actions);
  root.scrollIntoView({behavior:"smooth",block:"start"});
}
function aggregateHistory(history,field){
  const map=new Map();
  history.forEach(function(attempt){
    (attempt.items||[]).forEach(function(item){
      if(!item.answered)return;
      const key=field==="topicNo" ? (item.topicNo ? "Билет "+item.topicNo : "Общие вопросы") : item.category;
      if(!map.has(key))map.set(key,{name:key,total:0,correct:0});
      const row=map.get(key);row.total++;if(item.correct)row.correct++;
    });
  });
  return Array.from(map.values()).map(function(row){
    return {name:row.name,answered:row.total,correct:row.correct,total:row.total};
  }).sort(function(a,b){return a.correct/a.answered-b.correct/b.answered;});
}
function renderProgress(){
  const root=$("progressContent");root.innerHTML="";
  const history=readHistory();
  if(!history.length){
    const empty=el("div","content");
    const body=el("div","article-body");
    appendText(body,"h2","","Пока нет результатов");
    addParagraph(body,"Пройди несколько вопросов в разделе «Проверка». После этого здесь появится статистика по разделам и билетам.");
    empty.appendChild(body);root.appendChild(empty);return;
  }
  const all=history.flatMap(function(x){return x.items||[];}).filter(function(x){return x.answered;});
  const correct=all.filter(function(x){return x.correct;}).length;
  const percent=all.length?Math.round(correct/all.length*100):0;
  const overview=el("div","progress-overview");
  [["Попыток",history.length],["Ответов",all.length],["Верно",correct],["Общая точность",percent+"%"]].forEach(function(pair){
    const card=el("div","progress-stat");
    appendText(card,"b","",pair[1]);appendText(card,"span","",pair[0]);overview.appendChild(card);
  });
  root.appendChild(overview);
  const columns=el("div","progress-columns");
  const catPanel=el("section","progress-panel");
  appendText(catPanel,"h2","","Сложные разделы");
  const byCategory=aggregateHistory(history,"category");
  if(!byCategory.length)addParagraph(catPanel,"Пока недостаточно ответов для анализа.");
  byCategory.slice(0,10).forEach(function(row){
    const line=el("div","progress-row");
    appendText(line,"strong","",row.name);
    appendText(line,"span","",Math.round(row.correct/row.answered*100)+"% · "+row.correct+"/"+row.answered);
    catPanel.appendChild(line);
    const meter=el("div","mini-meter");const bar=el("span");bar.style.width=Math.round(row.correct/row.answered*100)+"%";meter.appendChild(bar);catPanel.appendChild(meter);
  });
  const historyPanel=el("section","progress-panel");
  appendText(historyPanel,"h2","","Последние попытки");
  history.slice().reverse().slice(0,15).forEach(function(attempt){
    const row=el("div","history-row");
    const left=el("div");
    appendText(left,"strong","",attempt.label||"Тест");
    appendText(left,"small","",new Date(attempt.date).toLocaleString("ru-RU"));
    appendText(row,"strong","",attempt.percent+"% · "+attempt.correct+"/"+attempt.answered);
    row.prepend(left);historyPanel.appendChild(row);
  });
  columns.append(catPanel,historyPanel);root.appendChild(columns);
  const ticketPanel=el("section","progress-panel");
  ticketPanel.style.marginTop="15px";
  appendText(ticketPanel,"h2","","Статистика по билетам");
  const byTopic=aggregateHistory(history,"topicNo");
  if(!byTopic.length)addParagraph(ticketPanel,"Попробуй сначала пройти тест по билетам.");
  byTopic.forEach(function(row){
    const line=el("div","progress-row");
    appendText(line,"span","",row.name);
    appendText(line,"strong","",Math.round(row.correct/row.answered*100)+"% · "+row.correct+"/"+row.answered);
    ticketPanel.appendChild(line);
  });
  root.appendChild(ticketPanel);
}
$("clearProgress").addEventListener("click",function(){
  if(!confirm("Удалить историю попыток из этого браузера?"))return;
  writeHistory([]);renderProgress();
});
$("startQuiz").addEventListener("click",function(){startQuiz();});
document.querySelectorAll("[data-quiz-mode]").forEach(function(button){
  button.addEventListener("click",function(){
    quizMode=button.dataset.quizMode;
    document.querySelectorAll("[data-quiz-mode]").forEach(function(b){b.classList.toggle("active",b===button);});
  });
});
if(bank.length===0){
  $("quizCard").innerHTML='<div class="empty-article">Банк вопросов не загрузился. Перезагрузи страницу.</div>';
}
renderProgress();

/* Register the offline cache after the page and its materials have loaded. */
if("serviceWorker" in navigator && location.protocol.indexOf("http")===0){
  window.addEventListener("load",function(){
    navigator.serviceWorker.register("./sw.js").catch(function(){});
  });
}
})();\n