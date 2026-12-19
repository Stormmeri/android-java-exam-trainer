window.EXAM_BANK = [
  {
    "id": "q001",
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
    "id": "q002",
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
    "id": "q003",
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
    "id": "q004",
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
    "id": "q005",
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
    "id": "q006",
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
    "id": "q007",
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
    "id": "q008",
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
    "id": "q009",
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
    "id": "q010",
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
    "id": "q011",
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
    "id": "q012",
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
    "id": "q013",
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
    "id": "q014",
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
    "id": "q015",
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
    "id": "q016",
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
    "id": "q017",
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
    "id": "q018",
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
    "id": "q019",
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
    "id": "q020",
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
    "id": "q021",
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
    "id": "q022",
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
    "id": "q023",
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
    "id": "q024",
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
    "id": "q025",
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
    "id": "q026",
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
    "id": "q027",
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
    "id": "q028",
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
    "id": "q029",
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
    "id": "q030",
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
    "id": "q031",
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
    "id": "q032",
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
    "id": "q033",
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
    "id": "q034",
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
    "id": "q035",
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
    "id": "q036",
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
    "id": "q037",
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
    "id": "q038",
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
    "id": "q039",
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
    "id": "q040",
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
    "id": "q041",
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
    "id": "q042",
    "topicNo": 36,
    "category": "SQLite",
    "q": "Когда вызывается SQLiteOpenHelper.onCreate()?",
    "options": [
      "Когда база создаётся впервые в приложении",
      "При каждом открытии экрана через onResume()",
      "При каждом SELECT из существующей таблицы",
      "При каждом запуске Gradle Sync в Android Studio"
    ],
    "correct": 0,
    "explanation": "onCreate() создаёт исходную схему, когда база создаётся впервые.",
    "type": "concept"
  },
  {
    "id": "q043",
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
    "id": "q044",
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
    "id": "q045",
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
    "id": "q046",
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
    "id": "q047",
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
    "id": "q048",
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
    "id": "q049",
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
    "id": "q050",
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
    "id": "q051",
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
    "id": "q052",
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
    "id": "q053",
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
    "id": "q054",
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
    "id": "q055",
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
    "id": "q056",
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
    "id": "q057",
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
    "id": "q058",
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
    "id": "q059",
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
    "id": "q060",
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
    "id": "q061",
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
    "id": "q062",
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
    "id": "q063",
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
    "id": "q064",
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
    "id": "q065",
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
    "id": "q066",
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
    "id": "q067",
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
    "id": "q068",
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
    "id": "q069",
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
    "id": "q070",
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
    "id": "q071",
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
    "id": "q072",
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
    "id": "q073",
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
    "id": "q074",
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
    "id": "q075",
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
