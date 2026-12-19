window.EXAM_BANK = [
  {
    "id": "legacy001",
    "topicNo": null,
    "category": "Основы Android",
    "q": "Какие четыре типа компонентов Android-приложения считаются основными?",
    "options": [
      "Activity, Service, BroadcastReceiver, ContentProvider",
      "Activity, View, Layout, Intent",
      "Fragment, Adapter, Cursor, Service",
      "Manifest, Gradle, APK, SDK"
    ],
    "correct": 0,
    "explanation": "Четыре компонента — Activity (экран), Service (работа без собственного UI), BroadcastReceiver (приём широковещательных сообщений), ContentProvider (управляемый обмен данными). Fragment, View и Adapter — важные классы, но не четыре основных компонента приложения.",
    "type": "concept"
  },
  {
    "id": "legacy002",
    "topicNo": null,
    "category": "Основы Android",
    "q": "Что такое AndroidManifest.xml?",
    "options": [
      "Файл, где хранится только XML-разметка экранов",
      "Файл описания приложения: компоненты, разрешения, метаданные и настройки",
      "Файл, куда Gradle сохраняет APK",
      "Файл с Java-классами приложения"
    ],
    "correct": 1,
    "explanation": "Manifest сообщает системе, что входит в приложение: Activity, Service, Receiver, разрешения uses-permission, intent-filter, тему, иконку, label и другие настройки. Разметки экранов обычно лежат в res/layout.",
    "type": "concept"
  },
  {
    "id": "legacy003",
    "topicNo": null,
    "category": "Основы Android",
    "q": "Для чего нужен класс R, например R.layout.activity_main или R.id.saveButton?",
    "options": [
      "Это класс, который вручную пишет разработчик для хранения всех экранов",
      "Это сгенерированный класс идентификаторов ресурсов проекта",
      "Это база данных SQLite",
      "Это главный класс приложения, который запускается первым"
    ],
    "correct": 1,
    "explanation": "R генерируется системой сборки из ресурсов res. R.layout — разметки, R.id — идентификаторы View, R.string — строки, R.drawable — изображения, R.array — массивы. Класс R не нужно создавать вручную.",
    "type": "concept"
  },
  {
    "id": "legacy004",
    "topicNo": null,
    "category": "Основы Android",
    "q": "Что такое Context в Android?",
    "options": [
      "Только ссылка на текущий экран приложения",
      "Объект, предоставляющий доступ к ресурсам, системным службам и запуску компонентов",
      "Объект SQLite Cursor",
      "Способ хранения состояния Activity"
    ],
    "correct": 1,
    "explanation": "Context — базовая точка доступа к окружению Android: ресурсы, getSystemService, запуск Activity/Service, доступ к файлам и т. п. Activity сама является Context. Application Context живёт дольше Activity и подходит для операций, не связанных с конкретным экраном.",
    "type": "concept"
  },
  {
    "id": "legacy005",
    "topicNo": null,
    "category": "Основы Android",
    "q": "Что произойдёт, если вызвать findViewById() до setContentView() для View из activity_main.xml?",
    "options": [
      "View всегда найдётся",
      "Сначала автоматически загрузится XML",
      "Обычно получим null, потому что нужная разметка ещё не установлена",
      "Android создаст новый View с таким id"
    ],
    "correct": 2,
    "explanation": "Сначала в onCreate() устанавливаем макет: setContentView(R.layout.activity_main); затем ищем элементы: findViewById(R.id...). Если вызвать поиск до установки макета, элемента в текущем дереве View ещё нет.",
    "type": "concept"
  },
  {
    "id": "legacy006",
    "topicNo": null,
    "category": "Основы Android",
    "q": "Какой слой Android непосредственно предоставляет приложению Java API фреймворка?",
    "options": [
      "Application Framework",
      "Только Linux Kernel",
      "Только HAL",
      "Папка res"
    ],
    "correct": 0,
    "explanation": "Упрощённая архитектура: Linux Kernel внизу; HAL даёт стандартизированный доступ к аппаратным модулям; Android Runtime и native libraries; Application Framework с Java API; сверху приложения. HAL — абстракция оборудования, а не слой экранов приложения.",
    "type": "concept"
  },
  {
    "id": "legacy007",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Какая последовательность основных callback обычно происходит при первом открытии Activity?",
    "options": [
      "onResume → onCreate → onStart",
      "onCreate → onStart → onResume",
      "onStart → onStop → onCreate",
      "onCreate → onPause → onDestroy"
    ],
    "correct": 1,
    "explanation": "Типичный старт: onCreate() — создание и начальная настройка; onStart() — Activity становится видимой; onResume() — Activity на переднем плане и готова к взаимодействию.",
    "type": "concept"
  },
  {
    "id": "legacy008",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Пользователь нажал Home и свернул Activity. Какова типичная последовательность?",
    "options": [
      "onPause → onStop",
      "onDestroy → onCreate",
      "onRestart → onResume",
      "onCreate → onStop"
    ],
    "correct": 0,
    "explanation": "При уходе с экрана обычно вызываются onPause(), затем onStop(). Activity не обязательно уничтожается: она может остаться в памяти и вернуться через onRestart() → onStart() → onResume().",
    "type": "concept"
  },
  {
    "id": "legacy009",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Пользователь нажал Back на текущей Activity. Что обычно произойдёт?",
    "options": [
      "Только onPause(), Activity остаётся поверх стека",
      "onPause → onStop → onDestroy",
      "onRestart → onStart → onResume",
      "Activity превращается в Service"
    ],
    "correct": 1,
    "explanation": "При обычном завершении текущей Activity Back удаляет её из back stack: onPause(), onStop(), onDestroy(). При повторном запуске экран будет создан заново через onCreate().",
    "type": "concept"
  },
  {
    "id": "legacy010",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Чем onPause() отличается от onStop()?",
    "options": [
      "Это полные синонимы",
      "onPause — Activity теряет фокус/активность; onStop — Activity полностью скрыта",
      "onStop вызывается раньше onPause",
      "onPause вызывается только при удалении приложения"
    ],
    "correct": 1,
    "explanation": "onPause — Activity больше не находится в состоянии активного взаимодействия, но может быть ещё частично видна. onStop — экран полностью невидим. В onPause не стоит выполнять долгие операции.",
    "type": "concept"
  },
  {
    "id": "legacy011",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Как правильно открыть SecondActivity из MainActivity через явный Intent?",
    "options": [
      "new Activity(SecondActivity)",
      "startActivity(new Intent(this, SecondActivity.class))",
      "SecondActivity.open()",
      "findViewById(SecondActivity.class)"
    ],
    "correct": 1,
    "explanation": "Явный Intent указывает конкретный компонент: Intent intent = new Intent(MainActivity.this, SecondActivity.class); startActivity(intent);. Класс SecondActivity должен быть зарегистрирован в Manifest, обычно Android Studio делает это при создании Activity.",
    "type": "concept"
  },
  {
    "id": "legacy012",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Как передать имя растения в другую Activity?",
    "options": [
      "intent.addText(\"name\", name)",
      "intent.putExtra(\"plant_name\", name)",
      "intent.setText(name)",
      "intent.startActivity(name)"
    ],
    "correct": 1,
    "explanation": "Данные передаются как extras: Intent intent = new Intent(this, DetailActivity.class); intent.putExtra(\"plant_name\", name); startActivity(intent);. Получатель читает getIntent().getStringExtra(\"plant_name\"). Ключ должен совпасть.",
    "type": "concept"
  },
  {
    "id": "legacy013",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "В чём главное отличие Fragment от Activity?",
    "options": [
      "Fragment — самостоятельное приложение",
      "Fragment — модульная часть интерфейса и поведения, размещаемая внутри Activity",
      "Fragment всегда запускается через startService",
      "Fragment не имеет жизненного цикла"
    ],
    "correct": 1,
    "explanation": "Fragment — повторно используемый модуль экрана внутри Activity. У него собственный жизненный цикл, но он связан с жизненным циклом Activity-хозяина. Activity может содержать один или несколько Fragment.",
    "type": "concept"
  },
  {
    "id": "legacy014",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Какой callback Fragment обычно используют, чтобы привязать обработчики к уже созданным View?",
    "options": [
      "onViewCreated()",
      "onStopService()",
      "onItemClick()",
      "onCreateOptionsMenu()"
    ],
    "correct": 0,
    "explanation": "onViewCreated(View view, Bundle savedInstanceState) вызывается после создания View фрагмента. Здесь удобно искать кнопки через view.findViewById(...) и устанавливать listeners. Важно очищать ссылки на View в onDestroyView().",
    "type": "concept"
  },
  {
    "id": "legacy015",
    "topicNo": null,
    "category": "Activity и Fragment",
    "q": "Могут ли два Fragment напрямую обращаться друг к другу как к соседним View?",
    "options": [
      "Да, всегда напрямую через findViewById",
      "Нет, обычно взаимодействие организуют через Activity/общую модель или интерфейс",
      "Только если у них одинаковый layout",
      "Можно только через Service"
    ],
    "correct": 1,
    "explanation": "В учебной схеме преподавателя ListFragment сообщает выбранный элемент Activity через интерфейс-слушатель, а Activity передаёт его DetailFragment. Это уменьшает жёсткую связанность фрагментов.",
    "type": "concept"
  },
  {
    "id": "legacy016",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Что такое ViewGroup?",
    "options": [
      "Контейнер, который может располагать внутри другие View",
      "Только кнопка",
      "Файл Manifest",
      "База данных интерфейсов"
    ],
    "correct": 0,
    "explanation": "View — отдельный элемент интерфейса (TextView, Button, EditText). ViewGroup — наследник View, который является контейнером и управляет дочерними View: LinearLayout, FrameLayout, ConstraintLayout и другие.",
    "type": "concept"
  },
  {
    "id": "legacy017",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Что означает android:id=\"@+id/plantName\"?",
    "options": [
      "Удалить id plantName",
      "Создать id plantName, если его ещё нет, и присвоить его элементу",
      "Подключить строку из strings.xml",
      "Добавить изображение plantName"
    ],
    "correct": 1,
    "explanation": "@+id означает объявление нового id-ресурса (если он ещё не создан). Затем элемент можно получить в Java через findViewById(R.id.plantName). @id обычно ссылается на уже существующий id.",
    "type": "concept"
  },
  {
    "id": "legacy018",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Чем match_parent отличается от wrap_content?",
    "options": [
      "match_parent занимает доступное пространство родителя; wrap_content подбирает размер под содержимое",
      "match_parent равен нулю; wrap_content равен экрану",
      "Оба всегда задают фиксированные 48dp",
      "match_parent задаёт текст, wrap_content — цвет"
    ],
    "correct": 0,
    "explanation": "match_parent — растянуться по доступному размеру родителя. wrap_content — занять размер, достаточный для собственного содержимого. В ConstraintLayout для растяжения между constraints часто используют 0dp (MATCH_CONSTRAINT).",
    "type": "concept"
  },
  {
    "id": "legacy019",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Что лучше использовать для размеров кнопки и текста?",
    "options": [
      "px для всего",
      "dp для размеров View и sp для размера текста",
      "sp для отступов и px для текста",
      "Только проценты"
    ],
    "correct": 1,
    "explanation": "dp (density-independent pixels) помогает сохранять физический размер View на экранах с разной плотностью. sp учитывает настройки масштаба шрифта пользователя и обычно используется для текста.",
    "type": "concept"
  },
  {
    "id": "legacy020",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "В чём разница между padding и margin?",
    "options": [
      "Padding — внешний отступ снаружи элемента; margin — внутренний",
      "Padding — внутренний отступ между содержимым и границей View; margin — внешний отступ от соседей",
      "Это одно и то же",
      "Margin меняет цвет, padding меняет шрифт"
    ],
    "correct": 1,
    "explanation": "Padding — пространство внутри элемента, вокруг его содержимого. Margin — расстояние снаружи элемента до соседних View или границы контейнера. В XML: android:padding и android:layout_margin.",
    "type": "concept"
  },
  {
    "id": "legacy021",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Что обязательно нужно для позиционирования View в ConstraintLayout?",
    "options": [
      "Как минимум одно горизонтальное и одно вертикальное ограничение",
      "Только android:gravity",
      "Всегда координаты x и y в пикселях",
      "Только android:layout_weight"
    ],
    "correct": 0,
    "explanation": "ConstraintLayout располагает View по constraints. Обычно каждому элементу нужно задать хотя бы одно горизонтальное и одно вертикальное ограничение относительно parent или другого View. 0dp часто означает растяжение между constraints.",
    "type": "concept"
  },
  {
    "id": "legacy022",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Для чего нужен метод setContentView(R.layout.activity_main)?",
    "options": [
      "Сохраняет базу данных",
      "Устанавливает XML-разметку как интерфейс Activity",
      "Запускает фоновый поток",
      "Удаляет все View"
    ],
    "correct": 1,
    "explanation": "setContentView загружает разметку и делает её корневым содержимым окна Activity. После вызова можно получать элементы этой разметки через findViewById().",
    "type": "concept"
  },
  {
    "id": "legacy023",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Как установить обработчик обычного нажатия кнопки в Java?",
    "options": [
      "button.setOnClickListener(v -> { ... });",
      "button.onClick = true;",
      "button.setTextListener();",
      "button.startActivity();"
    ],
    "correct": 0,
    "explanation": "setOnClickListener принимает OnClickListener. Внутри метода onClick(View v) выполняется действие. В старом синтаксисе: button.setOnClickListener(new View.OnClickListener(){ @Override public void onClick(View v){...} });",
    "type": "concept"
  },
  {
    "id": "legacy024",
    "topicNo": null,
    "category": "Интерфейс и XML",
    "q": "Для чего нужен Toast?",
    "options": [
      "Для хранения записи в SQLite",
      "Для краткого всплывающего сообщения без отдельного диалогового окна",
      "Для фонового сервиса",
      "Для создания Fragment"
    ],
    "correct": 1,
    "explanation": "Toast — короткое системное сообщение, например Toast.makeText(this, \"Сохранено\", Toast.LENGTH_SHORT).show();. Для подтверждения важных действий и выбора вариантов лучше использовать Dialog/AlertDialog или DialogFragment.",
    "type": "concept"
  },
  {
    "id": "legacy025",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Какие три части составляют простую схему ListView + Adapter?",
    "options": [
      "Виджет списка, источник данных и адаптер",
      "Activity, Service и Manifest",
      "SQLite, Gradle и APK",
      "Только массив данных"
    ],
    "correct": 0,
    "explanation": "ListView отображает строки; источник (массив, ArrayList, Cursor) содержит данные; Adapter связывает данные с View элементов списка.",
    "type": "concept"
  },
  {
    "id": "legacy026",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Для чего нужен ArrayAdapter?",
    "options": [
      "Для соединения простого массива/списка с элементами списка, часто TextView",
      "Для открытия Activity",
      "Для создания базы SQLite",
      "Для запроса в интернет"
    ],
    "correct": 0,
    "explanation": "ArrayAdapter получает Context, ресурс layout элемента и набор данных. Затем устанавливается: listView.setAdapter(adapter). После изменения источника вызывают notifyDataSetChanged().",
    "type": "concept"
  },
  {
    "id": "legacy027",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Какая роль у RecyclerView.Adapter?",
    "options": [
      "Хранит AndroidManifest.xml",
      "Создаёт ViewHolder и связывает данные с View элементов списка",
      "Управляет Wi-Fi",
      "Выполняет SQL-запросы самостоятельно"
    ],
    "correct": 1,
    "explanation": "RecyclerView.Adapter создаёт ViewHolder в onCreateViewHolder() и связывает конкретные данные с ним в onBindViewHolder(). Количество элементов возвращает getItemCount().",
    "type": "concept"
  },
  {
    "id": "legacy028",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Какие основные части обычно нужны RecyclerView?",
    "options": [
      "RecyclerView, Adapter, ViewHolder и LayoutManager",
      "Activity, Service и BroadcastReceiver",
      "Manifest, Gradle и Cursor",
      "Только TextView"
    ],
    "correct": 0,
    "explanation": "RecyclerView — контейнер списка. Adapter связывает модель с элементами. ViewHolder держит ссылки на View одного элемента. LayoutManager располагает элементы (список, сетка и т. п.).",
    "type": "concept"
  },
  {
    "id": "legacy029",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Что делает notifyDataSetChanged() у адаптера?",
    "options": [
      "Создаёт базу данных заново",
      "Сообщает списку, что набор данных изменился и отображение нужно обновить",
      "Закрывает приложение",
      "Запускает Service"
    ],
    "correct": 1,
    "explanation": "После добавления/удаления/изменения данных адаптеру нужно сообщить об изменениях. notifyDataSetChanged() обновляет весь набор; более точные notifyItemInserted/Removed/Changed эффективнее.",
    "type": "concept"
  },
  {
    "id": "legacy030",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Зачем в кастомном ListView Adapter используют convertView и ViewHolder?",
    "options": [
      "Чтобы каждый раз создавать всё заново",
      "Чтобы повторно использовать старую разметку и не искать View по id постоянно",
      "Чтобы удалить источник данных",
      "Чтобы передавать extras в Intent"
    ],
    "correct": 1,
    "explanation": "convertView — ранее созданная строка, которую ListView может повторно использовать. ViewHolder кэширует ссылки на TextView/ImageView. Это уменьшает создание объектов и повторные findViewById, повышая производительность.",
    "type": "concept"
  },
  {
    "id": "legacy031",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Что означает position в onItemClick(AdapterView, View, int position, long id)?",
    "options": [
      "Индекс выбранного элемента в списке",
      "ID приложения в Manifest",
      "Номер Android API",
      "Количество View на экране"
    ],
    "correct": 0,
    "explanation": "position — позиция выбранного элемента в данных адаптера. parent — список, view — нажатая строка, id — идентификатор строки, если он предусмотрен адаптером.",
    "type": "concept"
  },
  {
    "id": "legacy032",
    "topicNo": null,
    "category": "Списки и адаптеры",
    "q": "Зачем RecyclerView использует ViewHolder?",
    "options": [
      "Чтобы держать ссылки на дочерние View элемента и переиспользовать их",
      "Чтобы загружать интернет-страницы",
      "Чтобы автоматически создавать SQLite таблицы",
      "Чтобы хранить настройки Gradle"
    ],
    "correct": 0,
    "explanation": "ViewHolder — оболочка для View одного элемента списка. Он позволяет RecyclerView переиспользовать уже созданные визуальные элементы при прокрутке вместо постоянного создания новых.",
    "type": "concept"
  },
  {
    "id": "legacy033",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "Для чего в Android нужен фоновый поток?",
    "options": [
      "Чтобы выполнять долгую работу, не блокируя главный UI-поток",
      "Чтобы рисовать кнопки напрямую",
      "Чтобы менять разметку только из фонового потока",
      "Чтобы заменить Manifest"
    ],
    "correct": 0,
    "explanation": "UI-поток отвечает за отрисовку и обработку пользовательского ввода. Сеть, чтение больших файлов или тяжёлые вычисления нельзя выполнять на нём долго — интерфейс зависнет или возникнет ANR.",
    "type": "concept"
  },
  {
    "id": "legacy034",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "В AsyncTask<Params, Progress, Result> что означают три типа?",
    "options": [
      "Имя Activity, имя Service, имя Fragment",
      "Входные параметры, тип прогресса, тип результата",
      "Ширина, высота, цвет",
      "SQL-команда, таблица, курсор"
    ],
    "correct": 1,
    "explanation": "Params — данные, передаваемые в execute(); Progress — данные промежуточного прогресса; Result — тип результата doInBackground(), который получит onPostExecute().",
    "type": "concept"
  },
  {
    "id": "legacy035",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "Где выполняется doInBackground() у AsyncTask?",
    "options": [
      "На главном UI-потоке",
      "В фоновом рабочем потоке",
      "В отдельной Activity",
      "В AndroidManifest"
    ],
    "correct": 1,
    "explanation": "doInBackground() предназначен для фоновой работы. Нельзя напрямую менять TextView или другие UI элементы из него. Для вывода результата используется onPostExecute() или промежуточный publishProgress().",
    "type": "concept"
  },
  {
    "id": "legacy036",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "Какой метод AsyncTask вызывается на UI-потоке перед началом фоновой работы?",
    "options": [
      "onPreExecute()",
      "doInBackground()",
      "onUpgrade()",
      "onBind()"
    ],
    "correct": 0,
    "explanation": "Стандартный порядок: onPreExecute() на UI → doInBackground() в фоне → при необходимости onProgressUpdate() на UI → onPostExecute() на UI после результата.",
    "type": "concept"
  },
  {
    "id": "legacy037",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "Для чего нужен publishProgress() внутри doInBackground()?",
    "options": [
      "Для вызова onProgressUpdate() с промежуточным прогрессом",
      "Для сохранения базы данных",
      "Для открытия нового Activity",
      "Для остановки Gradle"
    ],
    "correct": 0,
    "explanation": "publishProgress(values) отправляет прогресс, который затем приходит в onProgressUpdate() на UI-потоке. Там можно обновить ProgressBar или текст статуса.",
    "type": "concept"
  },
  {
    "id": "legacy038",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "Можно ли обновлять TextView напрямую внутри doInBackground()?",
    "options": [
      "Да, всегда можно",
      "Нет, UI нужно обновлять на главном потоке, например в onPostExecute()",
      "Можно только если TextView пустой",
      "Можно только после onDestroy()"
    ],
    "correct": 1,
    "explanation": "Работа с View должна происходить на UI-потоке. В AsyncTask для конечного результата есть onPostExecute(Result); промежуточный прогресс показывают в onProgressUpdate().",
    "type": "concept"
  },
  {
    "id": "legacy039",
    "topicNo": null,
    "category": "Потоки и AsyncTask",
    "q": "Каков современный статус AsyncTask?",
    "options": [
      "Никогда не существовал",
      "Deprecated начиная с Android API 30; для нового кода используют Executor/другие современные механизмы",
      "Обязателен для каждой Activity",
      "Заменяет Service"
    ],
    "correct": 1,
    "explanation": "Для экзамена нужно знать AsyncTask по лекциям: Params, Progress, Result и четыре шага. Но официально API deprecated в Android 11 / API 30: документация рекомендует java.util.concurrent (например Executor).",
    "type": "concept"
  },
  {
    "id": "legacy040",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что представляет собой JSON-массив?",
    "options": [
      "Последовательность значений в квадратных скобках, например [{...},{...}]",
      "Только один объект в круглых скобках",
      "Java-класс Activity",
      "Таблица SQLite без столбцов"
    ],
    "correct": 0,
    "explanation": "JSON object — набор пар ключ:значение в фигурных скобках. JSON array — упорядоченная последовательность в квадратных скобках. В Android Java часто используют JSONArray и JSONObject.",
    "type": "concept"
  },
  {
    "id": "legacy041",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Какой класс обычно читает JSON-массив в Android Java?",
    "options": [
      "JSONArray",
      "RecyclerView",
      "SQLiteCursor",
      "IntentFilter"
    ],
    "correct": 0,
    "explanation": "Например JSONArray array = new JSONArray(jsonText); затем для каждой позиции JSONObject obj = array.getJSONObject(i); и достают поля через getString(\"name\"), getInt(\"days\") и т. д.",
    "type": "concept"
  },
  {
    "id": "legacy042",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Как правильно импортировать начальный JSON только при первом запуске приложения?",
    "options": [
      "Каждый раз удалять базу и загружать JSON заново",
      "Проверить, пуста ли таблица SQLite; если пуста — прочитать JSON из assets и вставить записи",
      "Не проверять и добавлять дубликаты при каждом открытии",
      "Сохранить JSON в AndroidManifest"
    ],
    "correct": 1,
    "explanation": "Сначала открываем БД и проверяем количество строк. Если таблица пуста, читаем assets/plants.json, парсим JSONArray и вставляем объекты. Иначе показываем уже сохранённые записи из SQLite.",
    "type": "concept"
  },
  {
    "id": "legacy043",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Для чего нужен SQLiteOpenHelper?",
    "options": [
      "Для управления созданием и обновлением локальной SQLite базы",
      "Для показа уведомлений",
      "Для отображения списка",
      "Для загрузки WebView"
    ],
    "correct": 0,
    "explanation": "Создаётся класс-наследник SQLiteOpenHelper. onCreate(SQLiteDatabase db) создаёт таблицы при первом создании БД; onUpgrade(db, oldVersion, newVersion) обновляет схему при смене версии.",
    "type": "concept"
  },
  {
    "id": "legacy044",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Когда вызывается SQLiteOpenHelper.onCreate()?",
    "options": [
      "При каждом нажатии на кнопку",
      "Когда база данных создаётся впервые и открывается через helper",
      "Только при удалении приложения",
      "Когда экран поворачивается"
    ],
    "correct": 1,
    "explanation": "onCreate вызывается при первом создании базы данных. SQL CREATE TABLE обычно пишут здесь. Для изменения существующей схемы используют onUpgrade().",
    "type": "concept"
  },
  {
    "id": "legacy045",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что такое Cursor в SQLite?",
    "options": [
      "Объект для последовательного чтения строк результата SQL-запроса",
      "Рисунок кнопки",
      "Сервис фоновой синхронизации",
      "Тип Intent"
    ],
    "correct": 0,
    "explanation": "Cursor указывает на текущую строку результата запроса. moveToFirst() перемещает на первую строку, moveToNext() — на следующую; getString()/getInt() читают столбцы по индексу.",
    "type": "concept"
  },
  {
    "id": "legacy046",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что нужно проверить перед чтением первой строки Cursor?",
    "options": [
      "cursor.isVisible()",
      "cursor.moveToFirst() вернул true",
      "cursor.start()",
      "cursor.onCreate()"
    ],
    "correct": 1,
    "explanation": "Если запрос вернул пустой набор, moveToFirst() вернёт false. Нельзя читать столбцы у пустого Cursor. После работы Cursor обязательно закрывают.",
    "type": "concept"
  },
  {
    "id": "legacy047",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Для чего нужен ContentValues?",
    "options": [
      "Контейнер пар столбец–значение для insert/update в SQLite",
      "Для передачи картинок в WebView",
      "Для хранения стилей XML",
      "Для запуска Activity"
    ],
    "correct": 0,
    "explanation": "ContentValues работает как набор ключ-значение: values.put(\"name\", \"Фикус\"); values.put(\"interval_days\", 7); затем db.insert(\"plants\", null, values) или db.update(...).",
    "type": "concept"
  },
  {
    "id": "legacy048",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Какой метод SQLiteDatabase обычно используют для получения набора строк по SQL-запросу?",
    "options": [
      "rawQuery()",
      "setContentView()",
      "startService()",
      "inflate()"
    ],
    "correct": 0,
    "explanation": "rawQuery(\"SELECT * FROM plants\", null) возвращает Cursor. execSQL() подходит для SQL-команд, не возвращающих строки результата (например CREATE TABLE, UPDATE без чтения результата). Для CRUD также есть insert/update/delete/query.",
    "type": "concept"
  },
  {
    "id": "legacy049",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что означает INTEGER в типах SQLite?",
    "options": [
      "Строка",
      "Целочисленное значение",
      "Двоичное изображение",
      "Цвет"
    ],
    "correct": 1,
    "explanation": "В учебной схеме SQLite: INTEGER — целые числа; REAL — числа с плавающей точкой; TEXT — строки; BLOB — бинарные данные.",
    "type": "concept"
  },
  {
    "id": "legacy050",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что обязательно делать с Cursor после завершения чтения?",
    "options": [
      "Оставить открытым навсегда",
      "Закрыть его, чтобы освободить ресурсы",
      "Преобразовать в Intent",
      "Перезапустить Activity"
    ],
    "correct": 1,
    "explanation": "Cursor держит ресурсы. Его закрывают после чтения (обычно в finally или try-with-resources, если доступно). Также закрывают другие используемые ресурсы, чтобы избежать утечек.",
    "type": "concept"
  },
  {
    "id": "legacy051",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Какой SQL нужен, чтобы добавить новое растение в таблицу plants?",
    "options": [
      "INSERT INTO plants (...) VALUES (...)",
      "SELECT FROM plants",
      "DROP DATABASE plants",
      "OPEN plants"
    ],
    "correct": 0,
    "explanation": "INSERT добавляет строку. В Android удобнее использовать ContentValues и db.insert(\"plants\", null, values). SELECT читает данные, UPDATE изменяет, DELETE удаляет.",
    "type": "concept"
  },
  {
    "id": "legacy052",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Чем внутреннее хранилище приложения отличается от общего внешнего?",
    "options": [
      "Внутренние файлы приложения по умолчанию доступны только этому приложению; внешнее хранилище имеет отдельные правила доступа и может быть общим/разделяемым",
      "Внутреннее хранилище всегда в интернете",
      "Внешнее хранилище — это SQLite",
      "Разницы нет"
    ],
    "correct": 0,
    "explanation": "openFileOutput()/openFileInput() работают с private files приложения. getExternalFilesDir() возвращает каталог файлов приложения на внешнем хранилище. Для общих файлов современных Android действуют scoped storage и системные средства выбора файлов.",
    "type": "concept"
  },
  {
    "id": "legacy053",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что делает MODE_APPEND при openFileOutput()?",
    "options": [
      "Перезаписывает файл с начала",
      "Добавляет новые данные в конец существующего файла",
      "Удаляет файл",
      "Делает файл доступным всем приложениям"
    ],
    "correct": 1,
    "explanation": "MODE_PRIVATE создаёт/перезаписывает приватный файл приложения. MODE_APPEND дописывает байты в конец существующего файла.",
    "type": "concept"
  },
  {
    "id": "legacy054",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Чем Service отличается от Activity?",
    "options": [
      "Service имеет обязательный экран, Activity — нет",
      "Service не имеет собственного UI и предназначен для работы без экрана",
      "Service — это XML-файл",
      "Activity не может взаимодействовать с Service"
    ],
    "correct": 1,
    "explanation": "Service — компонент без собственного интерфейса. Он может выполнять работу, когда пользователь не находится непосредственно на экране сервиса. Но Service сам по себе не создаёт отдельный поток.",
    "type": "concept"
  },
  {
    "id": "legacy055",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Создаёт ли Service отдельный рабочий поток автоматически?",
    "options": [
      "Да, всегда",
      "Нет, callbacks Service обычно выполняются на главном потоке процесса",
      "Только если Service назван MainService",
      "Только при наличии SQLite"
    ],
    "correct": 1,
    "explanation": "Это частая ловушка экзамена. Service по умолчанию работает на main thread процесса. Долгую работу нужно перенести в Thread/Executor/другой механизм, иначе UI может зависнуть и появится ANR.",
    "type": "concept"
  },
  {
    "id": "legacy056",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Какой callback вызывается при старте обычного started Service?",
    "options": [
      "onStartCommand()",
      "onViewCreated()",
      "onItemClick()",
      "onUpgrade()"
    ],
    "correct": 0,
    "explanation": "При вызове startService(Intent) система создаёт сервис, если нужно, и вызывает onStartCommand(). При binding вызывается onBind(). onCreate() вызывается при первом создании экземпляра.",
    "type": "concept"
  },
  {
    "id": "legacy057",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Что означает START_NOT_STICKY?",
    "options": [
      "Сервис обязательно перезапустить с тем же Intent",
      "Если система убьёт сервис, не нужно автоматически создавать его снова без нового запроса",
      "Сервис никогда не остановится",
      "Сервис привязан к Activity навсегда"
    ],
    "correct": 1,
    "explanation": "START_NOT_STICKY означает, что после уничтожения процесса сервис не требуется автоматически перезапускать без нового явного запроса. START_STICKY и START_REDELIVER_INTENT задают другие варианты восстановления.",
    "type": "concept"
  },
  {
    "id": "legacy058",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Что должен сделать разработчик, чтобы показать обычное уведомление на Android 8 и новее?",
    "options": [
      "Создать NotificationChannel до отправки уведомления",
      "Только вывести Toast",
      "Зарегистрировать RecyclerView",
      "Добавить строку в strings.xml"
    ],
    "correct": 0,
    "explanation": "На Android 8.0 (API 26)+ для обычных уведомлений нужен NotificationChannel. Для Android 13+ (API 33+) дополнительно требуется runtime-разрешение POST_NOTIFICATIONS для большинства уведомлений.",
    "type": "concept"
  },
  {
    "id": "legacy059",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Для чего нужен BroadcastReceiver?",
    "options": [
      "Для получения широковещательных сообщений от системы или приложений",
      "Для отображения списка",
      "Для компиляции Java",
      "Для хранения JSON-файла"
    ],
    "correct": 0,
    "explanation": "BroadcastReceiver получает сообщения о событиях, например о завершении загрузки или системных изменениях. Долгую работу из onReceive() нужно планировать через подходящий механизм, потому что callback должен быстро завершаться.",
    "type": "concept"
  },
  {
    "id": "legacy060",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Что такое ContentProvider?",
    "options": [
      "Компонент, предоставляющий структурированные данные другим компонентам/приложениям через стандартизованный интерфейс",
      "Контейнер View",
      "Инструмент Gradle",
      "Метод Activity"
    ],
    "correct": 0,
    "explanation": "ContentProvider предоставляет данные через content URI и операции CRUD. Другие приложения обращаются к нему через ContentResolver с учётом разрешений. Пример — контакты Android.",
    "type": "concept"
  },
  {
    "id": "legacy061",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Для чего нужен Parcelable?",
    "options": [
      "Для эффективной упаковки объектов в Parcel для передачи между Android-компонентами",
      "Для создания таблиц SQLite",
      "Для отрисовки кнопок",
      "Для запуска Gradle"
    ],
    "correct": 0,
    "explanation": "Parcelable — Android-интерфейс сериализации объекта в Parcel: описывают writeToParcel(), describeContents() и статический CREATOR. Его используют для передачи собственных объектов через Intent/Bundle. Все поля должны корректно записываться и читаться в том же порядке.",
    "type": "concept"
  },
  {
    "id": "legacy062",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "В чём роль PendingIntent в уведомлении?",
    "options": [
      "Представляет отложенное действие, которое система сможет выполнить при нажатии",
      "Создаёт базу данных",
      "Заменяет AndroidManifest",
      "Обновляет RecyclerView"
    ],
    "correct": 0,
    "explanation": "PendingIntent — токен, позволяющий другому системному компоненту выполнить заранее подготовленный Intent от имени приложения, например открыть DetailActivity при нажатии на уведомление.",
    "type": "concept"
  },
  {
    "id": "legacy063",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Что такое WebView?",
    "options": [
      "View-компонент, который отображает веб-страницу внутри приложения",
      "Отдельный браузер с адресной строкой и вкладками",
      "Система сборки",
      "SQL-таблица"
    ],
    "correct": 0,
    "explanation": "WebView — компонент интерфейса для показа web-контента внутри Activity. Сам по себе не является полнофункциональным браузером с адресной строкой и вкладками.",
    "type": "concept"
  },
  {
    "id": "legacy064",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Как загрузить страницу в WebView в Java?",
    "options": [
      "webView.loadUrl(\"https://example.com\");",
      "webView.setContentView();",
      "startService(\"https://example.com\");",
      "Intent.openUrl();"
    ],
    "correct": 0,
    "explanation": "Сначала в XML объявляют WebView, в Activity получают его через findViewById(), затем вызывают loadUrl(). Для сетевого доступа в Manifest нужна permission INTERNET.",
    "type": "concept"
  },
  {
    "id": "legacy065",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Включён ли JavaScript в WebView по умолчанию?",
    "options": [
      "Да, всегда",
      "Нет, по умолчанию выключен; включать только если он действительно нужен",
      "Он включается через Gradle автоматически",
      "JavaScript не поддерживается"
    ],
    "correct": 1,
    "explanation": "JavaScript выключен по умолчанию. При необходимости: webView.getSettings().setJavaScriptEnabled(true). Не включай его без нужды, особенно при загрузке неизвестного контента.",
    "type": "concept"
  },
  {
    "id": "legacy066",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Для чего нужен WebViewClient?",
    "options": [
      "Для управления навигацией и событиями загрузки страниц внутри WebView",
      "Для создания уведомлений",
      "Для работы с SQLite",
      "Для создания списка элементов"
    ],
    "correct": 0,
    "explanation": "WebViewClient помогает обрабатывать переходы и события загрузки/ошибок страницы. WebChromeClient отвечает за дополнительные браузерные возможности, например JavaScript dialogs, прогресс и окна.",
    "type": "concept"
  },
  {
    "id": "legacy067",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Почему опасно вызывать addJavascriptInterface() для WebView с неизвестным HTML?",
    "options": [
      "Потому что JavaScript может получить доступ к опубликованным методам Java-объекта приложения",
      "Потому что WebView удалит базу данных",
      "Потому что экран станет горизонтальным",
      "Потому что отключится Gradle"
    ],
    "correct": 0,
    "explanation": "addJavascriptInterface() предоставляет JavaScript доступ к методам объекта Java, отмеченным @JavascriptInterface. Если загруженный контент недоверенный, он может вызвать эти методы. Используй интерфейс только для доверенного содержимого и минимальный API.",
    "type": "concept"
  },
  {
    "id": "legacy068",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Какое разрешение обычно нужно для загрузки страницы из интернета?",
    "options": [
      "android.permission.INTERNET",
      "android.permission.CAMERA",
      "android.permission.READ_CONTACTS",
      "android.permission.VIBRATE"
    ],
    "correct": 0,
    "explanation": "В Manifest добавляют <uses-permission android:name=\"android.permission.INTERNET\" />. Это обычное install-time permission, отдельный диалог пользователя для него не требуется.",
    "type": "concept"
  },
  {
    "id": "legacy069",
    "topicNo": null,
    "category": "Gradle и сборка",
    "q": "Что такое Gradle в Android Studio?",
    "options": [
      "Система автоматизации сборки: обрабатывает настройки проекта, зависимости и задачи сборки",
      "Графический редактор XML",
      "СУБД",
      "Компонент, который показывает уведомления"
    ],
    "correct": 0,
    "explanation": "Gradle читает build-файлы, выполняет задачи, разрешает зависимости и организует сборку. Android Gradle Plugin добавляет к Gradle специальные возможности сборки Android-приложений.",
    "type": "concept"
  },
  {
    "id": "legacy070",
    "topicNo": null,
    "category": "Gradle и сборка",
    "q": "Для чего нужен модульный build.gradle (например app/build.gradle)?",
    "options": [
      "Для настроек конкретного модуля: плагины, SDK, defaultConfig, buildTypes и dependencies",
      "Только для текста приложения",
      "Для регистрации Activity вместо Manifest",
      "Для хранения фотографий"
    ],
    "correct": 0,
    "explanation": "Корневой build.gradle обычно содержит общие версии плагинов. app/build.gradle описывает конкретный Android-модуль: applicationId, compileSdk, minSdk, targetSdk, versionCode, versionName, buildTypes, dependencies.",
    "type": "concept"
  },
  {
    "id": "legacy071",
    "topicNo": null,
    "category": "Gradle и сборка",
    "q": "Что означает implementation в блоке dependencies?",
    "options": [
      "Подключение библиотеки/модуля как зависимости для компиляции и выполнения приложения",
      "Публикация приложения в Google Play",
      "Создание Activity",
      "Разрешение доступа к интернету"
    ],
    "correct": 0,
    "explanation": "implementation добавляет зависимость, необходимую модулю. Например implementation \"androidx.recyclerview:recyclerview:...\". Gradle должен найти библиотеку в подключённых репозиториях.",
    "type": "concept"
  },
  {
    "id": "legacy072",
    "topicNo": null,
    "category": "Gradle и сборка",
    "q": "Для чего нужен Gradle Wrapper (gradlew / gradlew.bat)?",
    "options": [
      "Чтобы запускать сборку с указанной в проекте версией Gradle без ручной установки этой версии",
      "Чтобы хранить ресурсы XML",
      "Чтобы открыть приложение на смартфоне",
      "Чтобы передавать данные между Activity"
    ],
    "correct": 0,
    "explanation": "Wrapper — скрипт запуска, который использует Gradle distribution, закреплённый в gradle/wrapper/gradle-wrapper.properties. Это помогает команде использовать одинаковую версию Gradle.",
    "type": "concept"
  },
  {
    "id": "legacy073",
    "topicNo": null,
    "category": "Gradle и сборка",
    "q": "Что означает minSdk в Android-конфигурации?",
    "options": [
      "Минимальную версию Android API, на которой приложение рассчитано запускаться",
      "Самую новую версию Android Studio",
      "Размер APK в мегабайтах",
      "Минимальное количество Activity"
    ],
    "correct": 0,
    "explanation": "minSdk задаёт минимальный API уровень устройства для установки. targetSdk сообщает, для какого поведения Android приложение адаптировано. compileSdk определяет API, доступные при компиляции.",
    "type": "concept"
  },
  {
    "id": "legacy074",
    "topicNo": null,
    "category": "Gradle и сборка",
    "q": "Что происходит при сборке Android-приложения в общих чертах?",
    "options": [
      "Ресурсы и код обрабатываются, Java компилируется, байткод преобразуется в DEX, приложение упаковывается и подписывается",
      "Только XML копируется в телефон",
      "Только запускается MainActivity",
      "Gradle преобразует APK обратно в Java"
    ],
    "correct": 0,
    "explanation": "Упрощённо: Gradle/AGP объединяют source code, ресурсы, manifest и зависимости; Java-код компилируется в bytecode, D8/R8 делает DEX и оптимизацию; затем ресурсы и DEX упаковываются в APK/AAB, выполняется подпись.",
    "type": "concept"
  },
  {
    "id": "legacy075",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Для чего нужен метод SQLiteDatabase.update()?",
    "options": [
      "Для изменения существующих строк по заданному условию",
      "Для чтения всех строк",
      "Для создания Activity",
      "Для удаления приложения"
    ],
    "correct": 0,
    "explanation": "update(table, values, whereClause, whereArgs) обновляет поля в строках, подходящих под условие. delete() удаляет строки, insert() добавляет. WHERE условие важно, иначе можно обновить все строки.",
    "type": "concept"
  },
  {
    "id": "legacy076",
    "topicNo": null,
    "category": "Хранение данных",
    "q": "Что лучше передавать в Intent при переходе к экрану редактирования растения?",
    "options": [
      "Сам весь SQLiteDatabase объект",
      "Идентификатор записи растения, затем заново загрузить запись из SQLite",
      "Все строки базы как один TextView",
      "Путь к APK"
    ],
    "correct": 1,
    "explanation": "Передают стабильный идентификатор: putExtra(\"plant_id\", plant.getId()). DetailActivity читает id и запрашивает нужное растение из SQLite. Это проще и надёжнее, чем пытаться передать целую базу.",
    "type": "concept"
  },
  {
    "id": "legacy077",
    "topicNo": null,
    "category": "Service, уведомления и системные компоненты",
    "q": "Может ли обычный Service гарантировать точное срабатывание каждый день, даже если приложение выгружено?",
    "options": [
      "Да, Service бесконечно работает всегда",
      "Нет, обычный Service не является точным планировщиком; для устойчивой периодической работы нужны подходящие системные API",
      "Да, если добавить Toast",
      "Нет, потому что SQLite не поддерживает даты"
    ],
    "correct": 1,
    "explanation": "Service — компонент для выполнения работы без UI, но не вечный таймер. Современный Android ограничивает фоновые процессы. Для отложенной и повторяемой работы рассматривают WorkManager или AlarmManager; на экзамене объясни идею Service и его ограничения.",
    "type": "concept"
  },
  {
    "id": "legacy078",
    "topicNo": null,
    "category": "WebView и сеть",
    "q": "Почему нельзя выполнять HttpURLConnection и долгий разбор ответа в UI-потоке?",
    "options": [
      "Потому что сеть и долгие операции блокируют обработку UI и могут вызвать ANR/NetworkOnMainThreadException",
      "Потому что Java не умеет работать с интернетом",
      "Потому что Cursor запрещён",
      "Потому что WebView работает только в фоне"
    ],
    "correct": 0,
    "explanation": "Сетевой запрос, чтение InputStream и разбор большого ответа выполняют в фоновом потоке (например ExecutorService или учебный AsyncTask). UI обновляют после получения результата на главном потоке.",
    "type": "concept"
  },
  {
    "id": "legacy079",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Зачем в работе 9_2 преподаватель предлагает создать отдельный класс FuelInfo?",
    "options": [
      "Чтобы хранить данные одной заправки как один объект с полями разных типов",
      "Чтобы автоматически создать XML-разметку",
      "Чтобы заменить все Activity одним экраном",
      "Чтобы выполнять SQL-запросы без базы данных"
    ],
    "correct": 0,
    "explanation": "Одна заправка — это не одно значение: у неё есть вид топлива, цена, объём и сумма. Класс FuelInfo объединяет эти связанные поля в один объект. Это проще и безопаснее, чем хранить все характеристики в разных строках или разрозненных массивах.",
    "type": "concept"
  },
  {
    "id": "legacy080",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что даёт ArrayList<FuelInfo> в приложении АЗС?",
    "options": [
      "Хранит несколько объектов FuelInfo — по одному на каждую заправку",
      "Хранит только один вид топлива",
      "Автоматически создаёт базу SQLite",
      "Заменяет обработчики RadioButton"
    ],
    "correct": 0,
    "explanation": "ArrayList — динамический список. В него добавляют новый объект после каждой заправки через add(). Тип FuelInfo указывает, что в списке лежат объекты этой модели, а не произвольные строки.",
    "type": "concept"
  },
  {
    "id": "legacy081",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Почему FuelInfo реализует Serializable в учебном примере передачи списка через Intent?",
    "options": [
      "Чтобы объект можно было упаковать и передать через механизм сериализации",
      "Чтобы объект автоматически сохранялся в SQLite",
      "Чтобы объект стал XML-разметкой",
      "Чтобы не создавать конструктор"
    ],
    "correct": 0,
    "explanation": "Serializable позволяет сериализовать объект в последовательность байтов для передачи через Bundle/Intent. Важно: это способ из учебного примера преподавателя. В Android также часто используют Parcelable; для экзамена нужно понимать оба термина и следовать формату задания.",
    "type": "concept"
  },
  {
    "id": "legacy082",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Какой метод Intent специально предназначен для передачи ArrayList<String> как extra?",
    "options": [
      "putStringArrayListExtra(\"products\", list)",
      "setContentView(list)",
      "findViewById(list)",
      "setAdapter(list)"
    ],
    "correct": 0,
    "explanation": "Для ArrayList<String> применяют putStringArrayListExtra(\"products\", list). Получатель извлекает список через getStringArrayListExtra(\"products\"). Ключ отправителя и получателя должен совпадать.",
    "type": "concept"
  },
  {
    "id": "legacy083",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "В работе 9_1/9_2 при выборе RadioButton цена топлива должна:",
    "options": [
      "Автоматически определяться по выбранному виду топлива",
      "Вводиться пользователем каждый раз вручную",
      "Храниться в AndroidManifest.xml",
      "Рассчитываться по имени Activity"
    ],
    "correct": 0,
    "explanation": "Слушатель RadioGroup/RadioButton вызывает метод fuel_price(). По id выбранной кнопки выбирается соответствующая фиксированная цена и отображается в поле цены. Это предотвращает ручной ввод неверной цены.",
    "type": "concept"
  },
  {
    "id": "legacy084",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Какой интерфейс-слушатель преподаватель использует в работе 10 для реакции на выбор строки ListView?",
    "options": [
      "AdapterView.OnItemClickListener",
      "View.OnDragListener",
      "TextWatcher",
      "OnCompletionListener"
    ],
    "correct": 0,
    "explanation": "AdapterView.OnItemClickListener обрабатывает нажатие на строку ListView. В метод onItemClick передаются parent, view, position и id. По position можно определить выбранную страну и показать соответствующий флаг.",
    "type": "concept"
  },
  {
    "id": "legacy085",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что обязательно сделать после реализации OnItemClickListener для ListView?",
    "options": [
      "Связать слушатель с конкретным ListView через setOnItemClickListener()",
      "Вызвать startService()",
      "Добавить второй AndroidManifest.xml",
      "Переименовать проект"
    ],
    "correct": 0,
    "explanation": "Одного implements и метода onItemClick недостаточно. Нужно подключить слушатель к тому списку, за которым он должен наблюдать: listView.setOnItemClickListener(this) или передать отдельный обработчик.",
    "type": "concept"
  },
  {
    "id": "legacy086",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Для чего в работе 11 преподаватель использует AlertDialog.Builder?",
    "options": [
      "Чтобы показать диалог с сообщением и кнопками подтверждения, отмены или исправления",
      "Чтобы автоматически создать таблицу SQLite",
      "Чтобы запустить фоновый поток",
      "Чтобы заменить Adapter"
    ],
    "correct": 0,
    "explanation": "AlertDialog.Builder собирает диалог: setTitle(), setMessage(), setPositiveButton(), setNegativeButton(), setNeutralButton(), затем create()/show(). В задании диалог помогает подтвердить добавление объекта Passenger или отменить/исправить введённые данные.",
    "type": "concept"
  },
  {
    "id": "legacy087",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Какова обычная роль положительной, отрицательной и нейтральной кнопок AlertDialog в учебном примере?",
    "options": [
      "Подтвердить действие; отказаться/отменить; выполнить нейтральное действие или просто закрыть диалог",
      "Свернуть приложение; перезапустить телефон; открыть Gradle",
      "Создать три новые Activity",
      "Добавить, обновить и удалить XML-файл"
    ],
    "correct": 0,
    "explanation": "В работе 11 положительная кнопка подтверждает добавление пассажира, отрицательная отменяет/очищает ввод, нейтральная оставляет возможность исправить сведения. Конкретное поведение определяет программист в обработчиках кнопок.",
    "type": "concept"
  },
  {
    "id": "legacy088",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Какой способ хранения отчёта во внутренней памяти преподаватель показывает в работе 11_3?",
    "options": [
      "openFileOutput() с FileOutputStream",
      "RecyclerView.Adapter",
      "WebView.loadUrl()",
      "getSharedPreferences() для большого файла"
    ],
    "correct": 0,
    "explanation": "Для внутреннего файла используют openFileOutput(\"report.txt\", MODE_PRIVATE), записывают байты через FileOutputStream и закрывают поток. Ошибки файловых операций обрабатывают try-catch; пустое имя файла нужно проверить до записи.",
    "type": "concept"
  },
  {
    "id": "legacy089",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Когда вызывается SQLiteOpenHelper.onCreate(SQLiteDatabase db)?",
    "options": [
      "Когда база данных создаётся впервые при открытии через helper",
      "Каждый раз при открытии любого экрана",
      "При каждом нажатии кнопки удаления",
      "Только при закрытии приложения"
    ],
    "correct": 0,
    "explanation": "onCreate создаёт таблицы, когда файл базы создаётся впервые. В учебной работе SQL CREATE TABLE помещается туда. При смене версии существующей БД вызывается onUpgrade().",
    "type": "concept"
  },
  {
    "id": "legacy090",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что делает SQLiteOpenHelper.getWritableDatabase()?",
    "options": [
      "Открывает базу для чтения и записи, а если её нет — создаёт её и вызывает нужный callback",
      "Удаляет все таблицы",
      "Преобразует JSON в XML",
      "Создаёт новый экран"
    ],
    "correct": 0,
    "explanation": "В учебной схеме создают HelperDB, вызывают getWritableDatabase(), получают SQLiteDatabase. При первом создании базы Android вызывает onCreate(); при необходимости обновления схемы — onUpgrade().",
    "type": "concept"
  },
  {
    "id": "legacy091",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что помещают в ContentValues перед вызовом db.insert()?",
    "options": [
      "Пары «имя столбца — значение» для новой строки",
      "Все элементы интерфейса",
      "Список Activity",
      "Содержимое AndroidManifest.xml"
    ],
    "correct": 0,
    "explanation": "Создают ContentValues cv и записывают поля: cv.put(\"name\", value); cv.put(\"email\", email); затем db.insert(TABLE_NAME, null, cv). Ключ должен совпасть с названием столбца.",
    "type": "concept"
  },
  {
    "id": "legacy092",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что возвращает SQLiteDatabase.insert()?",
    "options": [
      "ID вставленной строки или -1 при ошибке",
      "Всегда boolean true",
      "Объект Activity",
      "Список всех записей"
    ],
    "correct": 0,
    "explanation": "Метод insert() возвращает long: идентификатор новой строки либо -1, если вставка не удалась. Это можно использовать для проверки успешной регистрации или добавления объекта.",
    "type": "concept"
  },
  {
    "id": "legacy093",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что нужно проверить, если нельзя допускать повторную регистрацию пользователя?",
    "options": [
      "Есть ли уже такой логин или уникальная комбинация данных в SQLite до вставки",
      "Совпадает ли цвет кнопки с темой",
      "Открыт ли RecyclerView",
      "Есть ли файл Gradle в папке Downloads"
    ],
    "correct": 0,
    "explanation": "В работе 12_1 сначала проверяется существование записи по логину/паролю, затем выполняется регистрация или отказ. В реальном приложении уникальность логина лучше дополнительно закрепить ограничением UNIQUE в самой таблице.",
    "type": "concept"
  },
  {
    "id": "legacy094",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что возвращает Cursor после выполнения запроса SQLite?",
    "options": [
      "Результат запроса в виде строк и столбцов, по которому можно перемещаться",
      "Готовый XML-макет",
      "Новый Intent",
      "Файл APK"
    ],
    "correct": 0,
    "explanation": "Cursor — указатель на результат запроса. moveToFirst() переводит его на первую строку, moveToNext() — на следующую; getString()/getInt() читают значения столбцов. После работы cursor.close().",
    "type": "concept"
  },
  {
    "id": "legacy095",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "В работе 12_2 зачем преподаватель заменяет свободный EditText для типа жилья на Spinner?",
    "options": [
      "Чтобы пользователь выбирал только допустимые заранее варианты и не вводил разные написания одного значения",
      "Чтобы пользователь мог вводить длинные описания",
      "Чтобы автоматически сохранить запись в JSON",
      "Чтобы заменить базу данных"
    ],
    "correct": 0,
    "explanation": "Spinner подходит для ограниченного набора значений: «квартира», «дом», «комната». Это уменьшает опечатки и упрощает поиск/фильтрацию. Для выбора числа в пределах диапазона преподаватель предлагает SeekBar.",
    "type": "concept"
  },
  {
    "id": "legacy096",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Почему собственный ApartAdapter получает ArrayList<Apart>, а не ArrayList<String>?",
    "options": [
      "Чтобы получать поля объекта Apart отдельно и строить карточку с несколькими элементами",
      "Чтобы можно было хранить только один символ",
      "Чтобы убрать необходимость в SQLite",
      "Потому что Adapter не принимает строки"
    ],
    "correct": 0,
    "explanation": "Apart — модель одной записи с типом жилья, ценой, этажом и другими полями. ApartAdapter может взять каждое поле и показать его в отдельном TextView/элементе строки через собственный item_apart.xml.",
    "type": "concept"
  },
  {
    "id": "legacy097",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Что делает кастомный Adapter в работе 12_2?",
    "options": [
      "Связывает каждый объект Apart с пользовательским макетом одной карточки item_apart.xml",
      "Создаёт таблицу базы при старте",
      "Показывает веб-страницу",
      "Заменяет класс Activity"
    ],
    "correct": 0,
    "explanation": "Сначала создают item_apart.xml с элементами одной строки, затем ApartAdapter extends ArrayAdapter<Apart> и в getView() заполняет View данными объекта. MainActivity/AllView задаёт Adapter для ListView.",
    "type": "concept"
  },
  {
    "id": "legacy098",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Как устроен простой сценарий удаления записи в работе 12_3?",
    "options": [
      "Пользователь выбирает карточку, затем подтверждает удаление в диалоге",
      "Пользователь меняет тему приложения",
      "Сервис удаляет все записи каждую минуту",
      "Adapter сам удаляет базу данных при прокрутке"
    ],
    "correct": 0,
    "explanation": "В DeleteRecord список показывает карточки. После выбора нужного объекта программа просит подтвердить намерение удалить его через AlertDialog, затем выполняет db.delete() для конкретного ID.",
    "type": "concept"
  },
  {
    "id": "legacy099",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Как безопасно обновить конкретное жильё в SQLite?",
    "options": [
      "Выполнить update() с ContentValues и WHERE по уникальному ID записи",
      "Выполнить update() без WHERE",
      "Удалить всю базу и пересоздать без данных",
      "Изменить только текст в TextView"
    ],
    "correct": 0,
    "explanation": "Обновление должно затрагивать выбранную запись: db.update(TABLE_NAME, values, \"id=?\", new String[]{String.valueOf(id)}). Без WHERE обновятся все строки таблицы.",
    "type": "concept"
  },
  {
    "id": "legacy100",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Как преподаватель предлагает реализовать поиск в работе 12_3?",
    "options": [
      "Сформировать SQL-запрос с динамическим WHERE по заполненным критериям и показать результат через готовый ApartAdapter",
      "Перебирать все файлы проекта вручную",
      "Искать текст только в TextView",
      "Использовать onCreate() как поисковый запрос"
    ],
    "correct": 0,
    "explanation": "В примере пользователь может выбрать тип жилья, максимальную цену и наличие коммунальных платежей. Search.java формирует WHERE с подходящими условиями и передаёт найденные записи в ApartAdapter.",
    "type": "concept"
  },
  {
    "id": "legacy101",
    "topicNo": null,
    "category": "Практические работы 9–12",
    "q": "Какой правильный смысл у onUpgrade() в HelperDB?",
    "options": [
      "Обновить схему существующей БД при изменении версии",
      "Вывести сообщение Toast",
      "Сохранить текущий экран",
      "Добавить строку в RecyclerView"
    ],
    "correct": 0,
    "explanation": "onUpgrade(db, oldVersion, newVersion) используют при переходе к новой версии схемы. В учебной работе для простоты таблицу могут удалить и создать заново, но так теряются данные; при реальном обновлении нужна миграция.",
    "type": "concept"
  },
  {
    "id": "legacy102",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Для чего предназначен ContentProvider?",
    "options": [
      "Чтобы предоставить структурированные данные другим компонентам или приложениям через единый интерфейс",
      "Чтобы рисовать XML-кнопки",
      "Чтобы собирать APK",
      "Чтобы заменить любой Java-класс модели"
    ],
    "correct": 0,
    "explanation": "ContentProvider инкапсулирует данные и отдаёт их через ContentResolver. Он особенно нужен для обмена данными между приложениями. Если данные используются только внутри одного приложения, обычно достаточно SQLite напрямую.",
    "type": "concept"
  },
  {
    "id": "legacy103",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Какой объект клиент использует для обращения к ContentProvider?",
    "options": [
      "ContentResolver",
      "LayoutInflater",
      "NotificationManager",
      "SQLiteOpenHelper напрямую"
    ],
    "correct": 0,
    "explanation": "Клиент вызывает методы ContentResolver: query(), insert(), update(), delete(). Resolver по authority из content URI находит зарегистрированный provider и перенаправляет запрос.",
    "type": "concept"
  },
  {
    "id": "legacy104",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Что означает URI content://com.example.plants.provider/plants/5?",
    "options": [
      "Схема content://, authority провайдера, путь к набору plants и ID записи 5",
      "URL веб-сайта и номер порта",
      "Путь к XML-файлу интерфейса",
      "Название Gradle-модуля и версия SDK"
    ],
    "correct": 0,
    "explanation": "Content URI состоит из схемы content://, authority — уникального имени provider, пути к таблице/набору данных и необязательного ID конкретной строки.",
    "type": "concept"
  },
  {
    "id": "legacy105",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Какой метод ContentProvider обычно возвращает Cursor с найденными строками?",
    "options": [
      "query()",
      "onStart()",
      "setContentView()",
      "execute()"
    ],
    "correct": 0,
    "explanation": "query(uri, projection, selection, selectionArgs, sortOrder) выбирает данные и обычно возвращает Cursor. insert() добавляет, update() изменяет, delete() удаляет, getType() сообщает MIME-тип.",
    "type": "concept"
  },
  {
    "id": "legacy106",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Чем JSONObject отличается от JSONArray?",
    "options": [
      "JSONObject хранит пары ключ–значение, JSONArray — упорядоченную последовательность элементов",
      "JSONObject хранит только числа, JSONArray — только строки",
      "JSONObject — Activity, JSONArray — Service",
      "Разницы нет"
    ],
    "correct": 0,
    "explanation": "Пример объекта: {\"name\":\"Фикус\",\"days\":7}. Пример массива: [{\"name\":\"Фикус\"},{\"name\":\"Кактус\"}]. Для списка растений обычно внешний контейнер — JSONArray, каждый элемент — JSONObject.",
    "type": "concept"
  },
  {
    "id": "legacy107",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Какой класс Java Android удобен для разбора списка объектов JSON?",
    "options": [
      "JSONArray",
      "ArrayAdapter",
      "CursorAdapter",
      "IntentFilter"
    ],
    "correct": 0,
    "explanation": "Создаём JSONArray из текста JSON, затем в цикле получаем JSONObject через getJSONObject(i). Поля извлекаются по ключам: getString(\"name\"), getInt(\"days\"), getLong(\"lastWatered\").",
    "type": "concept"
  },
  {
    "id": "legacy108",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Откуда приложение может прочитать заранее включённый файл plants.json, который лежит в папке assets?",
    "options": [
      "Через getAssets().open(\"plants.json\") и InputStream",
      "Через findViewById(R.id.plants)",
      "Через onUpgrade()",
      "Через RecyclerView.Adapter"
    ],
    "correct": 0,
    "explanation": "Папка assets используется для файлов, которые поставляются вместе с приложением. getAssets().open() возвращает InputStream; его читают, собирают строку и передают в JSONArray/JSONObject.",
    "type": "concept"
  },
  {
    "id": "legacy109",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Как лучше избежать повторной загрузки исходного JSON при каждом запуске?",
    "options": [
      "Импортировать его в SQLite только при первом запуске/если таблица ещё пуста",
      "Каждый раз очищать SQLite и импортировать всё заново",
      "Загружать JSON только из WebView",
      "Сохранять JSON в AndroidManifest.xml"
    ],
    "correct": 0,
    "explanation": "JSON — стартовый набор данных. После первого импорта база становится основным локальным хранилищем. При следующем запуске читают SQLite, иначе появятся дубликаты или потеряются изменения пользователя.",
    "type": "concept"
  },
  {
    "id": "legacy110",
    "topicNo": null,
    "category": "ContentProvider и JSON",
    "q": "Какой подход подходит для резервного экспорта растений в JSON?",
    "options": [
      "Прочитать строки из SQLite, создать JSONArray/JSONObject и записать результат в файл",
      "Сделать скриншот RecyclerView",
      "Переименовать AndroidManifest.xml",
      "Сериализовать только текущую кнопку"
    ],
    "correct": 0,
    "explanation": "Получаем записи из SQLite через Cursor, для каждой создаём JSONObject с полями растения, складываем объекты в JSONArray, затем записываем jsonArray.toString() в файл через FileOutputStream/OutputStreamWriter.",
    "type": "concept"
  },
  {
    "id": "legacy111",
    "topicNo": null,
    "category": "Меню и навигация",
    "q": "В какой папке Android-проекта обычно создают XML-файл меню?",
    "options": [
      "res/menu",
      "res/layout",
      "res/drawable",
      "assets/menu"
    ],
    "correct": 0,
    "explanation": "Ресурсы меню размещают в res/menu, например res/menu/main_menu.xml. Разметки экранов находятся в res/layout, изображения — обычно в res/drawable.",
    "type": "concept"
  },
  {
    "id": "legacy112",
    "topicNo": null,
    "category": "Меню и навигация",
    "q": "Для чего Activity переопределяет onCreateOptionsMenu(Menu menu)?",
    "options": [
      "Чтобы создать/заполнить меню, обычно через MenuInflater.inflate()",
      "Чтобы обработать нажатие на кнопку в RecyclerView",
      "Чтобы создать таблицу SQLite",
      "Чтобы сохранить состояние Activity"
    ],
    "correct": 0,
    "explanation": "onCreateOptionsMenu() создаёт меню возможностей. Обычно внутри вызывают getMenuInflater().inflate(R.menu.main_menu, menu), чтобы наполнить объект Menu ресурсом XML.",
    "type": "concept"
  },
  {
    "id": "legacy113",
    "topicNo": null,
    "category": "Меню и навигация",
    "q": "Какой метод обрабатывает выбор конкретного пункта Options Menu?",
    "options": [
      "onOptionsItemSelected(MenuItem item)",
      "onCreate(Bundle state)",
      "onViewCreated(View view, Bundle state)",
      "onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion)"
    ],
    "correct": 0,
    "explanation": "onOptionsItemSelected(MenuItem item) получает выбранный пункт. По item.getItemId() сравнивают ID в switch/if и выполняют нужное действие.",
    "type": "concept"
  },
  {
    "id": "legacy114",
    "topicNo": null,
    "category": "Меню и навигация",
    "q": "Что обычно делает finish() при нажатии «Назад» из второй Activity?",
    "options": [
      "Завершает текущую Activity и возвращает к предыдущей в back stack",
      "Создаёт новый экземпляр главной Activity",
      "Удаляет всё приложение",
      "Очищает SQLite"
    ],
    "correct": 0,
    "explanation": "finish() завершает текущий экземпляр Activity. Если под ним есть предыдущая Activity в back stack, система показывает её. startActivity(new Intent(...)) запускает новый компонент, а не обязательно возвращает к старому экземпляру.",
    "type": "concept"
  },
  {
    "id": "legacy115",
    "topicNo": null,
    "category": "Меню и навигация",
    "q": "Что означает intent-filter с action MAIN и category LAUNCHER у Activity?",
    "options": [
      "Эта Activity является точкой запуска приложения из меню приложений",
      "Эта Activity автоматически открывает SQLite",
      "Эта Activity становится ContentProvider",
      "Эта Activity работает только в фоновом потоке"
    ],
    "correct": 0,
    "explanation": "ACTION_MAIN вместе с CATEGORY_LAUNCHER обозначает Activity, которую система предлагает запускать как входную точку приложения из лаунчера.",
    "type": "concept"
  },
  {
    "id": "legacy116",
    "topicNo": null,
    "category": "Меню и навигация",
    "q": "Как правильно определить, какой пункт меню выбрал пользователь?",
    "options": [
      "Сравнить item.getItemId() с R.id идентификаторами пунктов меню",
      "Проверить текст всех TextView на экране",
      "Вызвать findViewById() для каждого файла XML",
      "Посмотреть имя APK"
    ],
    "correct": 0,
    "explanation": "Каждому пункту меню в XML задают android:id. В onOptionsItemSelected() получают item.getItemId() и сравнивают с R.id.help, R.id.about и другими ID.",
    "type": "concept"
  },
  {
    "id": "legacy117",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Какой из перечисленных классов Android предоставляет доступ к системным контактам?",
    "options": [
      "ContactsContract",
      "SQLiteOpenHelper",
      "FileOutputStream",
      "ArrayAdapter"
    ],
    "correct": 0,
    "explanation": "В лекции 5 контакты читаются через встроенный провайдер ContactsContract. В том же списке названы CalendarContract, MediaStore, CallLog, Settings и другие системные провайдеры.",
    "type": "concept"
  },
  {
    "id": "legacy118",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Какой URI преподаватель использует для запроса списка контактов?",
    "options": [
      "ContactsContract.Contacts.CONTENT_URI",
      "R.layout.activity_main",
      "Intent.ACTION_SEND",
      "Uri.parse(\"file://data.json\")"
    ],
    "correct": 0,
    "explanation": "Для запроса контактов используется ContactsContract.Contacts.CONTENT_URI. Клиент получает ContentResolver через getContentResolver(), затем вызывает query().",
    "type": "concept"
  },
  {
    "id": "legacy119",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Что возвращает query() при чтении контактов?",
    "options": [
      "Cursor с результатами запроса",
      "Готовый ListView",
      "Объект Activity",
      "Файл APK"
    ],
    "correct": 0,
    "explanation": "query() возвращает Cursor. moveToNext() переводит курсор на следующую запись, getString() считывает значение столбца. После обработки Cursor нужно закрыть.",
    "type": "concept"
  },
  {
    "id": "legacy120",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Какое разрешение требуется для чтения контактов?",
    "options": [
      "Manifest.permission.READ_CONTACTS",
      "Manifest.permission.INTERNET",
      "Manifest.permission.CAMERA",
      "Manifest.permission.ACCESS_WIFI_STATE"
    ],
    "correct": 0,
    "explanation": "В AndroidManifest.xml указывается android.permission.READ_CONTACTS. Начиная с Android 6.0 / API 23 дополнительно нужно запросить runtime-разрешение у пользователя.",
    "type": "concept"
  },
  {
    "id": "legacy121",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Что нужно сделать на Android API 23 и новее, даже если READ_CONTACTS уже указан в Manifest?",
    "options": [
      "Проверить и при необходимости запросить разрешение во время работы приложения",
      "Пересобрать APK три раза",
      "Создать новый SQLiteOpenHelper",
      "Открыть WebView"
    ],
    "correct": 0,
    "explanation": "Лекция отдельно подчёркивает модель runtime permissions: проверка через ContextCompat.checkSelfPermission(), запрос через ActivityCompat.requestPermissions(), затем обработка ответа пользователя.",
    "type": "concept"
  },
  {
    "id": "legacy122",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "В каком callback обрабатывают ответ пользователя на запрос READ_CONTACTS?",
    "options": [
      "onRequestPermissionsResult()",
      "onCreateOptionsMenu()",
      "onUpgrade()",
      "onPostExecute()"
    ],
    "correct": 0,
    "explanation": "Activity переопределяет onRequestPermissionsResult(). Разрешение выдано, если соответствующий элемент grantResults равен PackageManager.PERMISSION_GRANTED.",
    "type": "concept"
  },
  {
    "id": "legacy123",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Какую дополнительную последовательность показывает лекция для создания контакта?",
    "options": [
      "Вставить запись в RawContacts, получить её ID, затем добавить данные в Data",
      "Создать новую Activity и сохранить в Intent",
      "Сначала удалить все контакты, затем создать SQLite",
      "Записать имя контакта в AndroidManifest.xml"
    ],
    "correct": 0,
    "explanation": "Контакт связан с несколькими таблицами. В учебной схеме сначала выполняется insert() в RawContacts, из URI получается ID, затем через ContentValues и insert() добавляются данные в Data.",
    "type": "concept"
  },
  {
    "id": "legacy124",
    "topicNo": null,
    "category": "Лекция 5 — системные провайдеры",
    "q": "Для чего при добавлении контакта применяется ContentValues?",
    "options": [
      "Для передачи набора пар «имя поля — значение» в операцию insert()",
      "Для создания разметки экрана",
      "Для запуска фонового потока",
      "Для преобразования Java-класса в JSON"
    ],
    "correct": 0,
    "explanation": "ContentValues — контейнер ключей и значений. Его передают в ContentResolver.insert(). insert() возвращает URI добавленной записи, из которого можно получить ID.",
    "type": "concept"
  },
  {
    "id": "legacy125",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Для чего в проекте создают FriendsContract?",
    "options": [
      "Чтобы централизованно хранить имена таблиц, колонок, authority, URI и MIME-типы",
      "Чтобы рисовать список друзей",
      "Чтобы создавать уведомления",
      "Чтобы хранить только пароль пользователя"
    ],
    "correct": 0,
    "explanation": "Contract Class — единый справочник констант. Он уменьшает количество строк, написанных вручную, и помогает избежать несовпадений в URI, названиях таблиц и столбцов.",
    "type": "concept"
  },
  {
    "id": "legacy126",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Как называется параметр, который задаёт уникальное имя ContentProvider в системе Android?",
    "options": [
      "authority",
      "projection",
      "selectionArgs",
      "sortOrder"
    ],
    "correct": 0,
    "explanation": "Authority — уникальный идентификатор провайдера. Он входит в content URI и должен совпадать с android:authorities в AndroidManifest.xml.",
    "type": "concept"
  },
  {
    "id": "legacy127",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Чем отличаются URI content://authority/friends и content://authority/friends/5?",
    "options": [
      "Первый указывает на набор друзей, второй — на запись с ID 5",
      "Первый указывает на одну запись, второй — на весь APK",
      "Первый предназначен для JSON, второй — для SQLite",
      "Ничем не отличаются"
    ],
    "correct": 0,
    "explanation": "Путь friends обозначает всю таблицу, а friends/5 — конкретную запись. В лекции эти варианты различаются через UriMatcher.",
    "type": "concept"
  },
  {
    "id": "legacy128",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Что означает шаблон friends/# в UriMatcher?",
    "options": [
      "Путь friends и затем числовой ID записи",
      "Любая строка из букв",
      "Имя базы данных",
      "Путь к папке res/layout"
    ],
    "correct": 0,
    "explanation": "Символ # в UriMatcher обозначает числовой сегмент. Он позволяет распознать URI конкретной записи, например friends/8.",
    "type": "concept"
  },
  {
    "id": "legacy129",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Для чего в лекции AppDatabase реализован как Singleton?",
    "options": [
      "Чтобы получать один общий экземпляр помощника базы данных через getInstance()",
      "Чтобы каждая кнопка создавала новую SQLite-базу",
      "Чтобы заменить ContentResolver",
      "Чтобы сохранять JSON в assets"
    ],
    "correct": 0,
    "explanation": "У класса приватный конструктор и метод getInstance(Context). Он создаёт экземпляр при первом обращении, а затем возвращает уже существующий.",
    "type": "concept"
  },
  {
    "id": "legacy130",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Когда SQLiteOpenHelper вызывает onCreate() в примере friends.db?",
    "options": [
      "При первом создании файла базы данных",
      "При каждом нажатии любой кнопки",
      "При каждом вызове getType()",
      "Только при закрытии приложения"
    ],
    "correct": 0,
    "explanation": "onCreate() вызывается при первом создании базы. В примере там создаётся таблица friends и добавляются начальные записи Tom и Bob.",
    "type": "concept"
  },
  {
    "id": "legacy131",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Для чего предназначен onUpgrade() в AppDatabase?",
    "options": [
      "Для миграции структуры БД при увеличении DATABASE_VERSION",
      "Для обновления TextView",
      "Для чтения одного контакта",
      "Для добавления пункта Options Menu"
    ],
    "correct": 0,
    "explanation": "Когда версия базы увеличивается, onUpgrade() получает старую и новую версии и должен изменить структуру без случайной потери нужных данных.",
    "type": "concept"
  },
  {
    "id": "legacy132",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Какой класс должен наследовать пользовательский провайдер?",
    "options": [
      "ContentProvider",
      "SQLiteOpenHelper",
      "ArrayAdapter",
      "AppCompatActivity"
    ],
    "correct": 0,
    "explanation": "AppProvider extends ContentProvider. Он принимает запросы через URI и реализует onCreate(), query(), insert(), update(), delete() и getType().",
    "type": "concept"
  },
  {
    "id": "legacy133",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Для чего нужен метод getType() у ContentProvider?",
    "options": [
      "Чтобы вернуть MIME-тип набора записей или одной записи",
      "Чтобы получить строку из EditText",
      "Чтобы создать таблицу SQLite",
      "Чтобы открыть новую Activity"
    ],
    "correct": 0,
    "explanation": "В примере UriMatcher определяет тип URI, после чего getType() возвращает CONTENT_TYPE для списка или CONTENT_ITEM_TYPE для одной записи.",
    "type": "concept"
  },
  {
    "id": "legacy134",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Что означает параметр projection в методе query()?",
    "options": [
      "Список столбцов, которые нужно получить",
      "Условие сортировки",
      "ID приложения",
      "Список разрешений пользователя"
    ],
    "correct": 0,
    "explanation": "query(uri, projection, selection, selectionArgs, sortOrder): projection определяет столбцы; selection — условие WHERE; selectionArgs — значения параметров; sortOrder — сортировку.",
    "type": "concept"
  },
  {
    "id": "legacy135",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Почему insert() в примере AppProvider разрешён только по URI всей таблицы FRIENDS?",
    "options": [
      "Потому что ID новой записи ещё не известен, он создаётся при вставке",
      "Потому что Cursor не поддерживает числа",
      "Потому что отдельная запись не может иметь имя",
      "Потому что URI не может содержать символы"
    ],
    "correct": 0,
    "explanation": "Новый ID выдаёт SQLite после вставки. Поэтому insert() принимает общий URI таблицы, а затем возвращает URI с ID новой строки.",
    "type": "concept"
  },
  {
    "id": "legacy136",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Что должен сделать update() или delete(), если пришёл URI вида friends/8?",
    "options": [
      "Добавить ограничение по _id = 8, чтобы затронуть только эту запись",
      "Игнорировать ID и обработать все строки",
      "Пересоздать всю базу",
      "Вызвать onCreateOptionsMenu()"
    ],
    "correct": 0,
    "explanation": "Для URI с FRIENDS_ID извлекают ID и дополняют selection условием по _id. Методы возвращают количество изменённых или удалённых строк.",
    "type": "concept"
  },
  {
    "id": "legacy137",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Какие атрибуты элемента provider в Manifest указывают класс и authority?",
    "options": [
      "android:name и android:authorities",
      "android:id и android:text",
      "android:width и android:height",
      "android:label и android:icon"
    ],
    "correct": 0,
    "explanation": "android:name указывает класс AppProvider, android:authorities — уникальное имя провайдера. Тег provider размещают внутри application.",
    "type": "concept"
  },
  {
    "id": "legacy138",
    "topicNo": null,
    "category": "Лекция 6 — собственный ContentProvider",
    "q": "Через какой объект MainActivity вызывает методы собственного AppProvider?",
    "options": [
      "ContentResolver, полученный через getContentResolver()",
      "Прямой вызов new AppProvider()",
      "LayoutInflater",
      "NotificationManager"
    ],
    "correct": 0,
    "explanation": "Клиент использует ContentResolver. Он вызывает query(), insert(), update() и delete(), а Android направляет запрос зарегистрированному provider по authority из URI.",
    "type": "concept"
  },
  {
    "id": "legacy139",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Какую библиотеку преподаватель использует в лекции 7 для работы с JSON?",
    "options": [
      "Gson",
      "Retrofit",
      "RecyclerView",
      "SQLiteOpenHelper"
    ],
    "correct": 0,
    "explanation": "В лекции подключается com.google.code.gson:gson:2.15.0. Gson преобразует Java-объекты и коллекции в JSON и обратно.",
    "type": "concept"
  },
  {
    "id": "legacy140",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "В какой файл и секцию добавляют зависимость Gson?",
    "options": [
      "В app/build.gradle, в секцию dependencies",
      "В AndroidManifest.xml, внутрь activity",
      "В activity_main.xml, внутрь ListView",
      "В strings.xml, внутрь resources"
    ],
    "correct": 0,
    "explanation": "Добавляют implementation com.google.code.gson:gson:2.15.0 в dependencies модуля app, затем выполняют Sync Now. Android Studio может предложить запись через libs.versions.toml.",
    "type": "concept"
  },
  {
    "id": "legacy141",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Зачем в примере Gson создан класс-обёртка DataItems?",
    "options": [
      "Чтобы хранить список users внутри JSON-объекта с ключом users",
      "Чтобы заменить модель User",
      "Чтобы создать ListView",
      "Чтобы избежать использования Gradle"
    ],
    "correct": 0,
    "explanation": "Без DataItems корнем JSON был бы массив. С обёрткой получается объект вида {\"users\":[...]}, который удобно расширять дополнительными полями.",
    "type": "concept"
  },
  {
    "id": "legacy142",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Как называется внутренний файл, который JSONHelper использует для хранения пользователей?",
    "options": [
      "data.json",
      "AndroidManifest.xml",
      "activity_main.xml",
      "friends.db"
    ],
    "correct": 0,
    "explanation": "В JSONHelper задано FILE_NAME = \"data.json\". Файл размещается во внутреннем хранилище приложения.",
    "type": "concept"
  },
  {
    "id": "legacy143",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Какой режим используется при открытии файла data.json на запись в примере?",
    "options": [
      "Context.MODE_PRIVATE",
      "MODE_APPEND",
      "MODE_WORLD_READABLE",
      "MODE_MULTI_PROCESS"
    ],
    "correct": 0,
    "explanation": "context.openFileOutput(FILE_NAME, Context.MODE_PRIVATE) открывает внутренний файл в приватном режиме. В лекции запись выполняется через FileOutputStream.",
    "type": "concept"
  },
  {
    "id": "legacy144",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Чем полезен try-with-resources при записи JSON?",
    "options": [
      "Поток закрывается автоматически после завершения блока",
      "Он автоматически создаёт JSON-модель",
      "Он заменяет обработчик ошибок",
      "Он обновляет ListView"
    ],
    "correct": 0,
    "explanation": "Конструкция try (FileOutputStream out = ...) автоматически закрывает поток даже при ошибке. Исключения дополнительно ловят и записывают в Logcat.",
    "type": "concept"
  },
  {
    "id": "legacy145",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Как в JSONHelper читают ранее сохранённый data.json?",
    "options": [
      "Через openFileInput(), InputStreamReader и Gson.fromJson()",
      "Через findViewById() и setText()",
      "Через getContentResolver().insert()",
      "Через onCreateOptionsMenu()"
    ],
    "correct": 0,
    "explanation": "Файл открывают через context.openFileInput(FILE_NAME), байты оборачивают в InputStreamReader, затем Gson.fromJson() восстанавливает объект DataItems, из которого берут List<User>.",
    "type": "concept"
  },
  {
    "id": "legacy146",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Какой тип коллекции MainActivity использует для объектов пользователей?",
    "options": [
      "List<User>",
      "Cursor<User>",
      "Intent<User>",
      "JSONArray<User>"
    ],
    "correct": 0,
    "explanation": "Данные хранятся в List<User>. ArrayAdapter<User> связывает список с ListView.",
    "type": "concept"
  },
  {
    "id": "legacy147",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Что нужно сделать после users.add(user), чтобы ListView отобразил новую запись?",
    "options": [
      "Вызвать adapter.notifyDataSetChanged()",
      "Вызвать onUpgrade()",
      "Пересоздать AndroidManifest.xml",
      "Отключить ListView"
    ],
    "correct": 0,
    "explanation": "После изменения коллекции нужно уведомить адаптер методом notifyDataSetChanged(), чтобы список перерисовал данные.",
    "type": "concept"
  },
  {
    "id": "legacy148",
    "topicNo": null,
    "category": "Лекция 7 — Gson и JSONHelper",
    "q": "Как обработать ситуацию, когда возраст введён не числом?",
    "options": [
      "Перехватить NumberFormatException при Integer.parseInt() и показать Toast",
      "Вызвать ContentResolver.delete()",
      "Сохранить ошибочную строку как ID",
      "Перезапустить Gradle"
    ],
    "correct": 0,
    "explanation": "В лекции возраст преобразуют через Integer.parseInt() внутри try-catch. При NumberFormatException показывают Toast и прекращают добавление пользователя.",
    "type": "concept"
  },
  {
    "id": "add-q001",
    "topicNo": 1,
    "category": "Основы Android",
    "q": "Какой компонент Android отвечает за экран приложения?",
    "options": [
      "Activity отвечает за экран и действия пользователя",
      "Service выполняет задачи без собственного экрана",
      "Receiver принимает широковещательные сообщения",
      "Provider открывает доступ к структурированным данным"
    ],
    "correct": 0,
    "explanation": "Activity — компонент верхнего уровня для пользовательского интерфейса. Остальные компоненты решают другие задачи.",
    "type": "concept"
  },
  {
    "id": "add-q002",
    "topicNo": 1,
    "category": "Основы Android",
    "q": "Что из перечисленного является задачей ContentProvider?",
    "options": [
      "Данные доступны через content URI и ContentResolver",
      "Layout размещает кнопки и элементы XML-макета",
      "Listener обрабатывает нажатия пользователя на экране",
      "Thread выполняет продолжительную работу отдельно"
    ],
    "correct": 0,
    "explanation": "Provider отделяет способ доступа к данным от внутренней реализации хранилища.",
    "type": "concept"
  },
  {
    "id": "add-q003",
    "topicNo": 2,
    "category": "Основы Android",
    "q": "В каком разделе Manifest обычно объявляют Activity?",
    "options": [
      "Внутри элемента application как элемент activity",
      "Внутри элемента uses-permission как элемент permission",
      "Внутри элемента resources как элемент layout",
      "Внутри элемента intent-filter как элемент action"
    ],
    "correct": 0,
    "explanation": "Компоненты приложения объявляются внутри application; разрешения задаются отдельно.",
    "type": "concept"
  },
  {
    "id": "add-q004",
    "topicNo": 2,
    "category": "Основы Android",
    "q": "Какая пара делает Activity точкой запуска из меню приложений?",
    "options": [
      "action MAIN вместе с category LAUNCHER",
      "action VIEW вместе с category DEFAULT",
      "action SEND вместе с category BROWSABLE",
      "action EDIT вместе с category HOME"
    ],
    "correct": 0,
    "explanation": "MAIN и LAUNCHER обозначают точку входа приложения.",
    "type": "concept"
  },
  {
    "id": "add-q005",
    "topicNo": 3,
    "category": "Жизненный цикл",
    "q": "Какова типичная последовательность первого запуска Activity?",
    "options": [
      "onCreate → onStart → onResume",
      "onStart → onCreate → onResume",
      "onResume → onStart → onCreate",
      "onCreate → onStop → onRestart"
    ],
    "correct": 0,
    "explanation": "При обычном запуске экран создаётся, становится видимым и затем активным.",
    "type": "concept"
  },
  {
    "id": "add-q006",
    "topicNo": 3,
    "category": "Жизненный цикл",
    "q": "Какой callback обычно следует за onPause при полном скрытии Activity?",
    "options": [
      "onStop сообщает, что Activity больше не видна",
      "onRestart возвращает Activity на передний план",
      "onCreate повторно создаёт текущий экран",
      "onDestroy всегда завершает весь процесс приложения"
    ],
    "correct": 0,
    "explanation": "onStop соответствует полной невидимости Activity.",
    "type": "concept"
  },
  {
    "id": "add-q007",
    "topicNo": 4,
    "category": "Жизненный цикл",
    "q": "Какой метод Fragment создаёт его XML-представление?",
    "options": [
      "onCreateView() возвращает View фрагмента",
      "onStart() регистрирует Activity в Manifest",
      "onDestroyView() создаёт новый макет фрагмента",
      "onResume() меняет состав контейнера экрана"
    ],
    "correct": 0,
    "explanation": "onCreateView отвечает за создание View фрагмента.",
    "type": "concept"
  },
  {
    "id": "add-q008",
    "topicNo": 4,
    "category": "Жизненный цикл",
    "q": "Что означает вызов onDestroyView() у Fragment?",
    "options": [
      "View уничтожена, но объект Fragment может сохраниться",
      "Удалена вся база SQLite вместе со всеми записями",
      "Закрыта Activity и все экраны из back stack",
      "Перезапущен процесс Android и очищена память устройства"
    ],
    "correct": 0,
    "explanation": "У Fragment есть отдельный жизненный цикл объекта и его View.",
    "type": "concept"
  },
  {
    "id": "add-q009",
    "topicNo": 5,
    "category": "Жизненный цикл",
    "q": "Где уместно приостановить воспроизведение, когда Activity теряет фокус?",
    "options": [
      "В onPause() при потере фокуса экрана",
      "В onCreate() при первом создании экрана",
      "В onRestart() при возврате на экран",
      "В onDestroy() при закрытии Activity"
    ],
    "correct": 0,
    "explanation": "onPause вызывается при потере фокуса; в нём быстро приостанавливают чувствительные к фокусу действия.",
    "type": "concept"
  },
  {
    "id": "add-q010",
    "topicNo": 6,
    "category": "Жизненный цикл",
    "q": "Что обычно происходит после нажатия Home?",
    "options": [
      "onPause и onStop, а экран может остаться в back stack",
      "onDestroy и удаление всех данных приложения из SQLite",
      "onCreate и onResume, будто приложение запустили заново",
      "onRestart и onStart до того, как экран станет невидимым"
    ],
    "correct": 0,
    "explanation": "Home обычно отправляет Activity в фон, но не обязательно уничтожает её.",
    "type": "concept"
  },
  {
    "id": "add-q011",
    "topicNo": 7,
    "category": "Activity и Intent",
    "q": "Как правильно открыть DetailActivity из MainActivity?",
    "options": [
      "Intent и startActivity() для указанного класса",
      "new DetailActivity() и прямой вызов show()",
      "findViewById() с классом DetailActivity в обработчике",
      "Вручную вызвать onCreate() у нового экрана"
    ],
    "correct": 0,
    "explanation": "Жизненным циклом Activity управляет система; переход выполняют через Intent.",
    "type": "concept"
  },
  {
    "id": "add-q012",
    "topicNo": 7,
    "category": "Activity и Intent",
    "q": "Что обычно делает finish() в Activity?",
    "options": [
      "Закрывает текущую Activity и возвращает назад",
      "Создаёт новый экран поверх текущего экземпляра",
      "Запускает Gradle Sync и пересобирает проект",
      "Останавливает процесс Android и очищает базу"
    ],
    "correct": 0,
    "explanation": "finish() завершает текущий экран, обычно возвращая к предыдущему в back stack.",
    "type": "concept"
  },
  {
    "id": "add-q013",
    "topicNo": 8,
    "category": "Activity и Intent",
    "q": "Какой Intent подходит для передачи текста в мессенджер?",
    "options": [
      "ACTION_SEND с типом text/plain и EXTRA_TEXT",
      "ACTION_VIEW с типом image/png и EXTRA_STREAM",
      "ACTION_EDIT с типом application/sqlite и EXTRA_ID",
      "ACTION_MAIN с типом text/html и EXTRA_TITLE"
    ],
    "correct": 0,
    "explanation": "ACTION_SEND предназначен для отправки данных, а EXTRA_TEXT содержит строку.",
    "type": "concept"
  },
  {
    "id": "add-q014",
    "topicNo": 8,
    "category": "Activity и Intent",
    "q": "Как передать строку между двумя Activity?",
    "options": [
      "putExtra с ключом, затем getStringExtra с тем же ключом",
      "setText в первой Activity, затем findViewById во второй",
      "Добавить строку в Manifest, затем прочитать её через R.id",
      "Записать строку в Logcat, затем найти её по имени класса"
    ],
    "correct": 0,
    "explanation": "Отправитель записывает extra, получатель читает значение по тому же ключу.",
    "type": "concept"
  },
  {
    "id": "add-q015",
    "topicNo": 9,
    "category": "Context",
    "q": "Какой Context обычно нужен для AlertDialog текущего экрана?",
    "options": [
      "Activity Context, связанный с окном и его темой",
      "Application Context, не связанный с окном экрана",
      "ContentResolver, который открывает SQLite-таблицу",
      "LayoutInflater, который заменяет объект Activity"
    ],
    "correct": 0,
    "explanation": "Диалог привязывается к окну Activity, поэтому обычно используют контекст экрана.",
    "type": "concept"
  },
  {
    "id": "add-q016",
    "topicNo": 10,
    "category": "Ресурсы",
    "q": "Что представляет собой R.id.saveButton?",
    "options": [
      "Сгенерированный идентификатор ресурса элемента интерфейса",
      "Имя Java-переменной, которое создаётся вручную разработчиком",
      "Название таблицы SQLite, в которой хранится кнопка",
      "Метод Activity, который автоматически обрабатывает нажатие"
    ],
    "correct": 0,
    "explanation": "R содержит автоматически сгенерированные идентификаторы ресурсов.",
    "type": "concept"
  },
  {
    "id": "add-q017",
    "topicNo": 11,
    "category": "Ресурсы",
    "q": "Где обычно хранят текстовые ресурсы Android-приложения?",
    "options": [
      "В res/values/strings.xml внутри ресурса string",
      "В app/src/main/java внутри класса MainActivity",
      "В AndroidManifest.xml внутри тега intent-filter",
      "В res/drawable внутри файла с расширением png"
    ],
    "correct": 0,
    "explanation": "strings.xml хранит строки, которые потом можно локализовать.",
    "type": "concept"
  },
  {
    "id": "add-q018",
    "topicNo": 12,
    "category": "Интерфейс",
    "q": "Что описывает XML-макет Android?",
    "options": [
      "Иерархию View и контейнеров, формирующих экран",
      "Порядок SQL-запросов, выполняемых при запуске Activity",
      "Список зависимостей, нужных Gradle для сборки проекта",
      "Набор callback, которые вызывает Android при сворачивании"
    ],
    "correct": 0,
    "explanation": "XML описывает дерево интерфейса, Java добавляет логику взаимодействия.",
    "type": "concept"
  },
  {
    "id": "add-q019",
    "topicNo": 13,
    "category": "Интерфейс",
    "q": "Чем visibility=\"gone\" отличается от visibility=\"invisible\"?",
    "options": [
      "Gone скрывает View и убирает занимаемое ею место",
      "Invisible удаляет View из дерева и освобождает место",
      "Gone скрывает только текст, но оставляет сам элемент",
      "Invisible полностью удаляет элемент из разметки приложения"
    ],
    "correct": 0,
    "explanation": "Invisible оставляет место, gone скрывает View и исключает её из размещения.",
    "type": "concept"
  },
  {
    "id": "add-q020",
    "topicNo": 14,
    "category": "Интерфейс",
    "q": "Что означает wrap_content для ширины элемента?",
    "options": [
      "Подбор ширины по содержимому элемента",
      "Заполнение всей доступной ширины родителя",
      "Фиксированная ширина в один пиксель экрана",
      "Ширина равна высоте соседнего элемента"
    ],
    "correct": 0,
    "explanation": "wrap_content подбирает размер под содержимое; match_parent занимает доступное место родителя.",
    "type": "concept"
  },
  {
    "id": "add-q021",
    "topicNo": 15,
    "category": "Интерфейс",
    "q": "Что делает запись android:id=\"@+id/saveButton\"?",
    "options": [
      "Создаёт ресурс id с именем saveButton для этой View",
      "Создаёт Java-класс saveButton в пакете текущего приложения",
      "Запускает обработчик нажатия кнопки сразу после инфляции",
      "Добавляет новую строку saveButton в таблицу SQLite"
    ],
    "correct": 0,
    "explanation": "@+id объявляет новый ID ресурса, который затем доступен через R.id.",
    "type": "concept"
  },
  {
    "id": "add-q022",
    "topicNo": 16,
    "category": "Интерфейс",
    "q": "Как отличить margin от padding?",
    "options": [
      "Margin — снаружи View, padding — между границей и содержимым",
      "Margin — внутри текста, padding — расстояние между View",
      "Margin меняет шрифт, padding задаёт цвет фона элемента",
      "Margin задаёт ширину, padding управляет жизненным циклом View"
    ],
    "correct": 0,
    "explanation": "Margin — внешний отступ; padding — внутренний.",
    "type": "concept"
  },
  {
    "id": "add-q023",
    "topicNo": 17,
    "category": "Ресурсы",
    "q": "Как задать для View фон из ресурса цвета?",
    "options": [
      "Указать ссылку на ресурс color в android:background",
      "Записать цвет в android:id и вызвать setOnClickListener",
      "Указать имя файла в android:layout_width и вызвать inflate",
      "Поместить код цвета в android:visibility и вызвать show"
    ],
    "correct": 0,
    "explanation": "Фон можно задавать ресурсом цвета, drawable или selector.",
    "type": "concept"
  },
  {
    "id": "add-q024",
    "topicNo": 18,
    "category": "Интерфейс",
    "q": "Какой контейнер располагает элементы последовательно по одной оси?",
    "options": [
      "LinearLayout, у которого задана горизонтальная или вертикальная ось",
      "FrameLayout, который организует таблицу со строками и столбцами",
      "ScrollView, который размещает произвольное число соседних экранов",
      "ConstraintLayout, который автоматически сортирует элементы по алфавиту"
    ],
    "correct": 0,
    "explanation": "LinearLayout располагает дочерние элементы последовательно по одной оси.",
    "type": "concept"
  },
  {
    "id": "add-q025",
    "topicNo": 19,
    "category": "Интерфейс",
    "q": "Для чего используется layout_weight в LinearLayout?",
    "options": [
      "Делить свободное место между дочерними View",
      "Менять вес APK при его сборке и установке",
      "Задавать приоритет SQL-запросам при поиске записей",
      "Менять размер текста в зависимости от длины строки"
    ],
    "correct": 0,
    "explanation": "Вес распределяет свободное место между дочерними элементами контейнера.",
    "type": "concept"
  },
  {
    "id": "add-q026",
    "topicNo": 20,
    "category": "Интерфейс",
    "q": "Что задаёт ConstraintLayout?",
    "options": [
      "Положение элементов через связи с родителем или соседними View",
      "Положение элементов только последовательным порядком в XML-файле",
      "Положение элементов через SQL-индексы и первичные ключи таблиц",
      "Положение элементов исключительно абсолютными координатами экрана"
    ],
    "correct": 0,
    "explanation": "ConstraintLayout использует связи constraints вместо абсолютного расположения.",
    "type": "concept"
  },
  {
    "id": "add-q027",
    "topicNo": 21,
    "category": "Списки",
    "q": "Какие основные части нужны для RecyclerView?",
    "options": [
      "RecyclerView, LayoutManager, Adapter и ViewHolder с данными",
      "ListView, Cursor, ContentProvider и MenuInflater для каждой строки",
      "Activity, Service, BroadcastReceiver и SQLiteOpenHelper для каждой записи",
      "TextView, Toast, Intent и Manifest для отображения коллекции"
    ],
    "correct": 0,
    "explanation": "RecyclerView нуждается в способе размещения строк, адаптере и ViewHolder.",
    "type": "concept"
  },
  {
    "id": "add-q028",
    "topicNo": 22,
    "category": "Списки",
    "q": "За что отвечает onBindViewHolder() в Adapter?",
    "options": [
      "Связывает данные конкретной позиции с элементами ViewHolder",
      "Создаёт файл XML для каждой записи при прокрутке списка",
      "Запускает Activity, когда пользователь выбирает строку списка",
      "Удаляет объект из SQLite при каждом обновлении RecyclerView"
    ],
    "correct": 0,
    "explanation": "onBindViewHolder() заполняет созданный ViewHolder данными текущей позиции.",
    "type": "concept"
  },
  {
    "id": "add-q029",
    "topicNo": 23,
    "category": "Интерфейс",
    "q": "Зачем сначала вызывают setContentView(), а потом findViewById()?",
    "options": [
      "Чтобы элементы макета уже существовали в дереве View",
      "Чтобы Android создал новый Gradle-модуль для каждого элемента",
      "Чтобы Manifest добавил id в список разрешений приложения",
      "Чтобы SQLite открыла таблицу и загрузила записи на экран"
    ],
    "correct": 0,
    "explanation": "findViewById ищет View в уже установленном дереве макета.",
    "type": "concept"
  },
  {
    "id": "add-q030",
    "topicNo": 24,
    "category": "Интерфейс",
    "q": "Какой слушатель обрабатывает долгое нажатие на View?",
    "options": [
      "OnLongClickListener с методом onLongClick",
      "OnClickListener с методом onShortClick",
      "OnTouchListener с методом onLongPressClick",
      "TextWatcher с методом afterLongClick"
    ],
    "correct": 0,
    "explanation": "OnLongClickListener предназначен для долгого нажатия и сообщает, обработано ли событие.",
    "type": "concept"
  },
  {
    "id": "add-q031",
    "topicNo": 25,
    "category": "Навигация и диалоги",
    "q": "Каким методом Activity подключает XML-ресурс Options Menu?",
    "options": [
      "onCreateOptionsMenu с MenuInflater.inflate",
      "onOptionsItemSelected с LayoutInflater.inflate",
      "onCreate с findViewById для каждого пункта меню",
      "onStart с SQLiteDatabase.query для чтения меню"
    ],
    "correct": 0,
    "explanation": "onCreateOptionsMenu наполняет объект Menu пунктами из XML.",
    "type": "concept"
  },
  {
    "id": "add-q032",
    "topicNo": 26,
    "category": "Навигация и диалоги",
    "q": "Для какого случая подходит Toast?",
    "options": [
      "Сообщить кратко о результате без выбора",
      "Подтвердить удаление с выбором кнопки",
      "Оставить сообщение в панели уведомлений",
      "Показать веб-страницу внутри приложения"
    ],
    "correct": 0,
    "explanation": "Toast подходит для краткой подсказки и не требует выбора пользователя.",
    "type": "concept"
  },
  {
    "id": "add-q033",
    "topicNo": 27,
    "category": "Навигация и диалоги",
    "q": "Когда полезнее использовать AlertDialog?",
    "options": [
      "Когда нужно показать сообщение и запросить решение пользователя",
      "Когда нужно отобразить длинный список с прокруткой внутри экрана",
      "Когда нужно сохранить коллекцию объектов в файл приложения",
      "Когда нужно запустить периодическое фоновое выполнение по расписанию"
    ],
    "correct": 0,
    "explanation": "AlertDialog подходит для подтверждений и выбора действия; для отображения данных используют другие элементы.",
    "type": "concept"
  },
  {
    "id": "add-q034",
    "topicNo": 28,
    "category": "Фоновые задачи",
    "q": "Что важно помнить о Service в Android?",
    "options": [
      "Service сам по себе не создаёт отдельный рабочий поток",
      "Service всегда запускается в отдельном процессе системы",
      "Service автоматически показывает окно поверх Activity",
      "Service сохраняет данные SQLite без вызова методов базы"
    ],
    "correct": 0,
    "explanation": "Service — компонент, а не поток. Длительные задачи выносят отдельно.",
    "type": "concept"
  },
  {
    "id": "add-q035",
    "topicNo": 29,
    "category": "Фоновые задачи",
    "q": "Какой метод вызывается у BroadcastReceiver при получении события?",
    "options": [
      "onReceive с Context и полученным Intent",
      "onStartCommand с SQLiteDatabase и строкой поиска",
      "onCreateView с LayoutInflater и родительским контейнером",
      "onBind с IBinder и объектом текущей Activity"
    ],
    "correct": 0,
    "explanation": "Receiver получает событие через onReceive(Context, Intent).",
    "type": "concept"
  },
  {
    "id": "add-q036",
    "topicNo": 30,
    "category": "Хранение данных",
    "q": "Через что клиент обычно обращается к ContentProvider?",
    "options": [
      "Через ContentResolver и адресуемый content URI",
      "Через LayoutInflater и идентификатор View в XML",
      "Через NotificationManager и канал системных уведомлений",
      "Через Adapter и позицию выбранного элемента списка"
    ],
    "correct": 0,
    "explanation": "Клиентский код использует ContentResolver для запросов к URI провайдера.",
    "type": "concept"
  },
  {
    "id": "add-q037",
    "topicNo": 31,
    "category": "Фоновые задачи",
    "q": "Почему нельзя выполнять долгий сетевой запрос в UI-потоке?",
    "options": [
      "Поток интерфейса перестанет обрабатывать ввод и отрисовку",
      "Android автоматически создаст вторую Activity для запроса",
      "SQLite заблокирует запись всех ресурсов приложения навсегда",
      "Intent перестанет передавать extras между экранами приложения"
    ],
    "correct": 0,
    "explanation": "Долгая операция блокирует главный поток и может вызвать ANR.",
    "type": "concept"
  },
  {
    "id": "add-q038",
    "topicNo": 32,
    "category": "Фоновые задачи",
    "q": "Где выполняется doInBackground() у классического AsyncTask?",
    "options": [
      "В фоновом потоке, не в основном UI-потоке",
      "В основном UI-потоке, перед первым вызовом onCreate",
      "В процессе Gradle, одновременно с компиляцией Java-кода",
      "В потоке рендеринга XML до создания View экрана"
    ],
    "correct": 0,
    "explanation": "doInBackground выполняется в фоне; onPostExecute — в UI-потоке.",
    "type": "concept"
  },
  {
    "id": "add-q039",
    "topicNo": 33,
    "category": "Сеть",
    "q": "Что нужно проверить после выполнения HTTP-запроса?",
    "options": [
      "Проверить HTTP-код и закрыть соединение",
      "Проверить ID кнопки и цвет XML-макета",
      "Проверить размер APK и версию Android Studio",
      "Проверить callbacks Activity и число Fragment"
    ],
    "correct": 0,
    "explanation": "Проверяй response code, читаемый поток, исключения и освобождение соединения.",
    "type": "concept"
  },
  {
    "id": "add-q040",
    "topicNo": 34,
    "category": "Файлы",
    "q": "Какой способ подходит для записи приватного файла приложения?",
    "options": [
      "Context.openFileOutput с подходящим режимом записи",
      "ContentResolver.query с URI системного списка контактов",
      "NotificationManager.notify с номером канала и иконкой",
      "findViewById с ID поля и методом setText для сохранения"
    ],
    "correct": 0,
    "explanation": "openFileOutput записывает файл во внутреннее хранилище приложения.",
    "type": "concept"
  },
  {
    "id": "add-q041",
    "topicNo": 35,
    "category": "SQLite",
    "q": "Какой порядок соответствует CRUD?",
    "options": [
      "Create, Read, Update, Delete для работы с записями",
      "Connect, Run, Upload, Download для сборки приложения",
      "Create, Render, Use, Debug для построения интерфейса",
      "Copy, Rename, Undo, Deploy для публикации APK"
    ],
    "correct": 0,
    "explanation": "CRUD — создание, чтение, обновление и удаление записей.",
    "type": "concept"
  },
  {
    "id": "add-q043",
    "topicNo": 37,
    "category": "SQLite",
    "q": "Что делает Cursor после выполнения SELECT?",
    "options": [
      "Перемещается по строкам результата и читает значения столбцов",
      "Создаёт таблицу и назначает первичный ключ для каждой записи",
      "Автоматически обновляет RecyclerView при изменении базы данных",
      "Запускает службу и передаёт ей все записи по Intent"
    ],
    "correct": 0,
    "explanation": "Cursor — указатель на строки результата запроса; его нужно закрывать.",
    "type": "concept"
  },
  {
    "id": "add-q044",
    "topicNo": 38,
    "category": "Сеть",
    "q": "Как загрузить страницу внутри Android-приложения?",
    "options": [
      "Показать WebView и вызвать loadUrl() для страницы",
      "Добавить TextView и поместить URL через setText()",
      "Открыть SQLite и выполнить SELECT для адреса",
      "Создать Receiver и прочитать URL через onReceive()"
    ],
    "correct": 0,
    "explanation": "WebView показывает веб-контент внутри интерфейса приложения.",
    "type": "concept"
  },
  {
    "id": "add-q045",
    "topicNo": 39,
    "category": "Системные функции",
    "q": "Что необходимо создать для уведомлений на Android 8 и новее?",
    "options": [
      "NotificationChannel с ID и настройками уведомлений",
      "XML-макет для каждого отдельного системного сообщения",
      "Activity с MAIN и LAUNCHER для каждого уведомления",
      "Таблица SQLite для хранения цвета уведомлений"
    ],
    "correct": 0,
    "explanation": "NotificationChannel нужен для группировки и настройки уведомлений на Android 8+.",
    "type": "concept"
  },
  {
    "id": "add-q046",
    "topicNo": 40,
    "category": "Данные",
    "q": "Что передаёт Parcelable между Android-компонентами?",
    "options": [
      "Parcelable упаковывает поля объекта в Parcel",
      "Строку из strings.xml для показа на экране",
      "Ссылку на текущее окно Activity в памяти",
      "SQL-команду для создания таблицы базы данных"
    ],
    "correct": 0,
    "explanation": "Parcelable — Android-механизм упаковки данных в Parcel для передачи.",
    "type": "concept"
  },
  {
    "id": "add-q047",
    "topicNo": 41,
    "category": "Сборка",
    "q": "Для чего используется Gradle в Android-проекте?",
    "options": [
      "Собирать проект и подключать библиотеки",
      "Размещать элементы внутри XML-макета экрана",
      "Обрабатывать нажатия и долгие жесты на View",
      "Читать строки таблицы через SQLite Cursor"
    ],
    "correct": 0,
    "explanation": "Gradle автоматизирует задачи сборки и подключения зависимостей.",
    "type": "concept"
  },
  {
    "id": "add-q048",
    "topicNo": 42,
    "category": "Сборка",
    "q": "Что означает minSdk в конфигурации Android-проекта?",
    "options": [
      "Минимальная версия Android для установки",
      "API, доступный только при компиляции кода",
      "Версия Java для запуска IDE на компьютере",
      "Минимальный размер окна для открытия Activity"
    ],
    "correct": 0,
    "explanation": "minSdk задаёт минимальный уровень платформы для установки приложения.",
    "type": "concept"
  },
  {
    "id": "add-q049",
    "topicNo": 43,
    "category": "Ресурсы",
    "q": "Почему строки приложения лучше хранить в strings.xml?",
    "options": [
      "Чтобы централизовать текст и поддерживать локализацию",
      "Чтобы ускорить выполнение SQL-запросов и индексацию SQLite",
      "Чтобы управлять жизненным циклом Activity без callback",
      "Чтобы автоматически создавать новые Java-классы из строк"
    ],
    "correct": 0,
    "explanation": "Строковые ресурсы упрощают повторное использование и перевод текста.",
    "type": "concept"
  },
  {
    "id": "add-q050",
    "topicNo": 44,
    "category": "Ресурсы",
    "q": "Что обычно задают в styles.xml?",
    "options": [
      "Общие параметры оформления элементов",
      "Переходы между Activity через Intent",
      "Схема таблиц и обновление базы SQLite",
      "Запросы к серверу и чтение HTTP-ответов"
    ],
    "correct": 0,
    "explanation": "Стили объединяют параметры оформления; строки хранятся отдельно.",
    "type": "concept"
  },
  {
    "id": "add-q051",
    "topicNo": 45,
    "category": "Навигация и диалоги",
    "q": "Что задаёт тег item в XML меню?",
    "options": [
      "Отдельный пункт меню с id, подписью и настройками",
      "Запись SQLite с полями id, title и внешним ключом",
      "Дочерний элемент LinearLayout с шириной и высотой",
      "Отдельный экран приложения, объявленный в AndroidManifest"
    ],
    "correct": 0,
    "explanation": "item описывает пункт меню, а обработчик выполняется в Java.",
    "type": "case"
  },
  {
    "id": "add-q052",
    "topicNo": 46,
    "category": "Сборка и отладка",
    "q": "Что полезнее всего искать в Logcat после падения приложения?",
    "options": [
      "Исключение и строку проекта в stack trace",
      "Список изображений в drawable и размеры макета",
      "Номер последней сборки APK и путь к папке assets",
      "Список всех Activity, которые объявлены в Manifest"
    ],
    "correct": 0,
    "explanation": "Stack trace помогает найти тип ошибки и место её возникновения.",
    "type": "case"
  },
  {
    "id": "add-q053",
    "topicNo": 47,
    "category": "Практические работы",
    "q": "Что нужно проверить перед преобразованием EditText в число?",
    "options": [
      "Пустое значение и корректность формата введённого числа",
      "Наличие строки в Manifest и существование drawable-ресурса",
      "Количество ViewHolder и версию Android Gradle Plugin",
      "Статус уведомительного канала и exported у Service"
    ],
    "correct": 0,
    "explanation": "Пустой или некорректный ввод может привести к NumberFormatException.",
    "type": "case"
  },
  {
    "id": "add-q054",
    "topicNo": 48,
    "category": "Fragment и Activity",
    "q": "Как Fragment обычно передаёт Activity начальные параметры?",
    "options": [
      "Через Bundle arguments до добавления Fragment",
      "Прямым вызовом onCreate() у Activity вручную",
      "Строкой в Manifest, которую читают через R.id",
      "Статической ссылкой на Activity внутри класса"
    ],
    "correct": 0,
    "explanation": "Bundle arguments — стандартный способ передать начальные параметры фрагменту.",
    "type": "case"
  },
  {
    "id": "add-q055",
    "topicNo": 49,
    "category": "Сборка и отладка",
    "q": "Где обычно находится Java-класс MainActivity?",
    "options": [
      "В модуле app, в src/main/java внутри пакета приложения",
      "В каталоге res/drawable рядом с изображениями и иконками",
      "В AndroidManifest.xml внутри элемента intent-filter",
      "В папке build/outputs рядом с готовым APK-файлом"
    ],
    "correct": 0,
    "explanation": "Java-исходники лежат в src/main/java, ресурсы — в src/main/res.",
    "type": "case"
  },
  {
    "id": "add-q056",
    "topicNo": 50,
    "category": "Практические работы",
    "q": "Что должно быть первым при решении практического задания?",
    "options": [
      "Разобрать требования и определить данные, экраны и действия",
      "Сразу создать много классов, не проверяя нужный сценарий",
      "Сначала добавить все возможные библиотеки в dependencies",
      "Сначала реализовать уведомления, не создавая экран приложения"
    ],
    "correct": 0,
    "explanation": "Начинай с требования, модели и главного рабочего сценария, затем расширяй.",
    "type": "case"
  },
  {
    "id": "add-q057",
    "topicNo": 21,
    "category": "Код и сценарии",
    "q": "RecyclerView пустой, хотя коллекция содержит объекты. Что проверить первым?",
    "options": [
      "Установлены ли LayoutManager и Adapter у RecyclerView",
      "Создан ли отдельный BroadcastReceiver для каждой строки списка",
      "Есть ли strings.xml в папке res/values у приложения",
      "Добавлены ли все строки в Manifest как uses-permission"
    ],
    "correct": 0,
    "explanation": "RecyclerView нуждается в LayoutManager и Adapter; без них он не покажет коллекцию.",
    "type": "case"
  },
  {
    "id": "add-q058",
    "topicNo": 22,
    "category": "Код и сценарии",
    "q": "После добавления объекта в ArrayList новый элемент не появился. Что сделать?",
    "options": [
      "Обновить данные адаптера и уведомить его об изменении",
      "Перезапустить Gradle Sync и удалить каталог build полностью",
      "Заменить все TextView в макете на новые объекты через Java",
      "Добавить второй AndroidManifest и зарегистрировать адаптер в нём"
    ],
    "correct": 0,
    "explanation": "После изменения коллекции нужно сообщить Adapter, что данные изменились.",
    "type": "case"
  },
  {
    "id": "add-q059",
    "topicNo": 23,
    "category": "Код и сценарии",
    "q": "Кнопка не находится через findViewById и возвращает null. Возможная причина?",
    "options": [
      "До setContentView() или указан неверный id",
      "Класс View не реализует Parcelable и CREATOR",
      "В Manifest нет разрешения на чтение SQLite",
      "В Gradle не задан targetSdk для этой View"
    ],
    "correct": 0,
    "explanation": "Поиск выполняется только в текущем дереве View и требует корректного id.",
    "type": "case"
  },
  {
    "id": "add-q060",
    "topicNo": 24,
    "category": "Код и сценарии",
    "q": "Как обработать долгий клик так, чтобы событие считалось принятым?",
    "options": [
      "Вернуть true из onLongClick после выполнения действия",
      "Вернуть false из onClick после вызова finish у Activity",
      "Вызвать setText у каждой View и вернуть объект Intent",
      "Записать событие в SQLite и вызвать onCreateOptionsMenu"
    ],
    "correct": 0,
    "explanation": "Возвращаемое значение onLongClick указывает, обработано ли событие.",
    "type": "case"
  },
  {
    "id": "add-q061",
    "topicNo": 25,
    "category": "Код и сценарии",
    "q": "Пункт меню выбран, но обработчик не реагирует. Что проверить?",
    "options": [
      "Совпадает ли item.getItemId с ID пункта XML-меню",
      "Создан ли RecyclerView и назначен ли ему ViewHolder",
      "Закрыт ли Cursor после предыдущего запроса к базе",
      "Установлено ли разрешение POST_NOTIFICATIONS в Manifest"
    ],
    "correct": 0,
    "explanation": "Обработчик сравнивает ID выбранного MenuItem с ID, объявленным в XML.",
    "type": "case"
  },
  {
    "id": "add-q062",
    "topicNo": 27,
    "category": "Код и сценарии",
    "q": "Удаление записи должно происходить только после подтверждения. Что использовать?",
    "options": [
      "AlertDialog с отдельными действиями подтверждения и отмены",
      "Toast с длительностью LENGTH_LONG и автоматическим удалением",
      "WebView с загрузкой SQL-команды во внутренней странице",
      "Service с запуском нового потока после каждого нажатия"
    ],
    "correct": 0,
    "explanation": "Диалог должен выполнить delete только в обработчике подтверждения.",
    "type": "case"
  },
  {
    "id": "add-q063",
    "topicNo": 28,
    "category": "Код и сценарии",
    "q": "Внутри Service операция загрузки файла блокирует приложение. Что не так?",
    "options": [
      "Длительная задача выполняется в UI-потоке",
      "Service не описан в strings.xml и не имеет layout",
      "Intent не содержит MAIN и не запускает Activity",
      "SQLiteOpenHelper не хранит файлы в таблицах"
    ],
    "correct": 0,
    "explanation": "Service сам по себе не переносит работу в фоновой поток.",
    "type": "case"
  },
  {
    "id": "add-q064",
    "topicNo": 29,
    "category": "Код и сценарии",
    "q": "Динамически зарегистрированный Receiver больше не нужен экрану. Что сделать?",
    "options": [
      "Снять регистрацию через unregisterReceiver",
      "Вызвать finish() и удалить класс Receiver",
      "Удалить приложение из списка проектов IDE",
      "Изменить ID Activity и снова загрузить макет"
    ],
    "correct": 0,
    "explanation": "Динамическую регистрацию обязательно снимают, когда слушатель больше не нужен.",
    "type": "case"
  },
  {
    "id": "add-q065",
    "topicNo": 33,
    "category": "Код и сценарии",
    "q": "HTTP-запрос выполняется на главном потоке и вызывает зависание. Как исправить?",
    "options": [
      "Перенести запрос в Executor или другой рабочий поток",
      "Заменить HttpURLConnection на findViewById в XML-макете",
      "Увеличить ширину окна Activity через layout_width и padding",
      "Повторно вызвать onCreate у Activity после каждого ответа"
    ],
    "correct": 0,
    "explanation": "Сеть выполняется в фоне; интерфейс обновляют после возврата результата в UI-поток.",
    "type": "case"
  },
  {
    "id": "add-q066",
    "topicNo": 34,
    "category": "Код и сценарии",
    "q": "После записи файл пустой или не читается. Что проверить?",
    "options": [
      "Режим записи, кодировку, закрытие потока и путь файла",
      "Цвет фона, ориентацию LinearLayout и размер текста TextView",
      "Наличие LayoutManager, Adapter и количества элементов Cursor",
      "Порядок MAIN/LAUNCHER у экрана, который открывает файл"
    ],
    "correct": 0,
    "explanation": "Проблемы чтения/записи часто связаны с путём, режимом и незакрытым потоком.",
    "type": "case"
  },
  {
    "id": "add-q067",
    "topicNo": 35,
    "category": "Код и сценарии",
    "q": "Удаление одной записи SQLite удалило все строки таблицы. Вероятная ошибка?",
    "options": [
      "В delete не было условия WHERE по уникальному ID",
      "В Cursor использован метод moveToNext вместо moveToFirst",
      "В strings.xml текст ресурса не соответствует названию таблицы",
      "В RecyclerView установлен LinearLayoutManager вместо GridLayoutManager"
    ],
    "correct": 0,
    "explanation": "Без WHERE операция затрагивает все строки; фильтруй по первичному ключу.",
    "type": "case"
  },
  {
    "id": "add-q068",
    "topicNo": 36,
    "category": "Код и сценарии",
    "q": "Новая колонка не появляется в базе после изменения CREATE TABLE. Что проверить?",
    "options": [
      "Версию базы и реализацию onUpgrade с миграцией схемы",
      "Цвет темы приложения и ширину поля в activity_main.xml",
      "Имя Activity, указанное в категории DEFAULT у IntentFilter",
      "Значение layout_weight у кнопки, запускающей базу данных"
    ],
    "correct": 0,
    "explanation": "Существующая база не пересоздаётся от простого изменения SQL в onCreate; нужна миграция версии.",
    "type": "case"
  },
  {
    "id": "add-q069",
    "topicNo": 37,
    "category": "Код и сценарии",
    "q": "При пустом результате SELECT код падает на чтении первого столбца. Почему?",
    "options": [
      "Cursor не проверили через moveToFirst или moveToNext",
      "Не установили NotificationChannel перед созданием Cursor",
      "Не указали android:exported у Activity в Manifest",
      "Не создали XML-ресурс меню для метода onOptionsItemSelected"
    ],
    "correct": 0,
    "explanation": "Перед чтением необходимо проверить, есть ли строка результата.",
    "type": "case"
  },
  {
    "id": "add-q070",
    "topicNo": 39,
    "category": "Код и сценарии",
    "q": "Приложение на Android 13 не показывает уведомление. Что проверить?",
    "options": [
      "Проверить POST_NOTIFICATIONS и канал уведомлений",
      "Проверить MAIN/LAUNCHER у каждой кнопки экрана",
      "Проверить wrap_content в карточке растения",
      "Проверить Provider в Android Studio через Palette"
    ],
    "correct": 0,
    "explanation": "На Android 13+ для обычных уведомлений требуется runtime-разрешение; канал нужен на Android 8+.",
    "type": "case"
  },
  {
    "id": "add-q071",
    "topicNo": 40,
    "category": "Код и сценарии",
    "q": "В Intent передают большой объект Plant, но он теряется или вызывает ошибку. Лучший вариант?",
    "options": [
      "Передать ID записи и загрузить объект из базы на втором экране",
      "Создать несколько копий Activity и передать объект через поле static",
      "Сохранить объект в тексте Toast и прочитать после возвращения",
      "Добавить поля модели напрямую в AndroidManifest приложения"
    ],
    "correct": 0,
    "explanation": "Для крупных данных лучше передать устойчивый идентификатор, а сам объект прочитать из хранилища.",
    "type": "case"
  },
  {
    "id": "add-q072",
    "topicNo": 42,
    "category": "Код и сценарии",
    "q": "После изменения зависимостей IDE подчёркивает Gradle-файл ошибкой. Что сделать?",
    "options": [
      "Проверить синтаксис и версии, затем выполнить Sync",
      "Перенести зависимости в strings.xml и открыть экран заново",
      "Добавить RecyclerView в Manifest и очистить базу",
      "Изменить все ID макета и перезапустить Logcat"
    ],
    "correct": 0,
    "explanation": "Gradle Sync проверяет и загружает конфигурацию проекта и библиотеки.",
    "type": "case"
  },
  {
    "id": "add-q073",
    "topicNo": 46,
    "category": "Код и сценарии",
    "q": "В Logcat есть NullPointerException. Как действовать?",
    "options": [
      "Найти первую строку проекта в stack trace и проверить объект",
      "Сразу удалить весь модуль app и создать проект заново",
      "Изменить targetSdk, пока сообщение не исчезнет из списка",
      "Добавить новый Provider, чтобы Android повторил запуск приложения"
    ],
    "correct": 0,
    "explanation": "Stack trace указывает место ошибки; чаще всего нужно проверить null-ссылку и порядок инициализации.",
    "type": "case"
  },
  {
    "id": "add-q074",
    "topicNo": 47,
    "category": "Код и сценарии",
    "q": "Пользователь ввёл вместо числа слово, а приложение аварийно завершилось. Что добавить?",
    "options": [
      "Проверку ввода и обработку NumberFormatException",
      "Переход на другую Activity через ACTION_VIEW и URI",
      "Дополнительный пункт меню и новый ContentProvider",
      "Повторную установку приложения из Android Studio без очистки данных"
    ],
    "correct": 0,
    "explanation": "Парсинг чисел должен учитывать пустые и некорректные строки.",
    "type": "case"
  },
  {
    "id": "add-q075",
    "topicNo": 50,
    "category": "Практические работы",
    "q": "В PlantCare данные после перезапуска исчезают. Какой компонент хранения нужен?",
    "options": [
      "SQLite для постоянного офлайн-хранения изменений",
      "Toast, чтобы сохранить последнее сообщение на экране",
      "LayoutManager, чтобы RecyclerView удерживал записи в памяти",
      "IntentFilter, чтобы Activity снова открывала прошлый список"
    ],
    "correct": 0,
    "explanation": "Коллекция в памяти теряется при завершении процесса; SQLite хранит записи между запусками.",
    "type": "case"
  }
];
\n