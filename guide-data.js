window.ANDROID_GUIDE = {
  lessons: [
    {
      id:"l1", group:"Старт и устройство проекта", title:"Лекция 1. Знакомство с Android Studio и первым проектом",
      simple:"Android Studio — мастерская, в которой собирают приложение. Проект — это папка со всеми деталями: экранами, кодом, картинками, настройками и инструкциями для Android.",
      detail:"Создай проект через New Project и выбери шаблон Empty Views Activity. В этом курсе используется Java и XML-разметка. Главный экран обычно представлен классом MainActivity, а его макет — файлом activity_main.xml. Gradle собирает исходники и ресурсы в устанавливаемый APK или App Bundle. У приложения есть имя пакета, SDK-настройки и AndroidManifest.xml.",
      steps:["Открой Android Studio → New Project.","Выбери Empty Views Activity, а не Compose-шаблон.","Укажи название проекта, package name, язык Java и подходящий Minimum SDK.","Дождись завершения Gradle Sync. Открой MainActivity.java и activity_main.xml.","Переключись в XML-файле на Design или Split, чтобы видеть макет и его код одновременно."],
      code:["// Типичный каркас Activity на Java","public class MainActivity extends AppCompatActivity {","    @Override","    protected void onCreate(Bundle savedInstanceState) {","        super.onCreate(savedInstanceState);","        setContentView(R.layout.activity_main);","    }","}"].join("\n"),
      mistakes:["Не выбирай Compose, если работа должна быть на XML и Java.","Не переименовывай package name без необходимости: он используется в структуре приложения.","Не считай Gradle ошибкой только потому, что первая синхронизация занимает время."],
      exam:"Объясни, какие файлы нужны для простого экрана: MainActivity.java, activity_main.xml и AndroidManifest.xml."
    },
    {
      id:"l2", group:"Интерфейс: элементы и разметка", title:"Лекция 2. View, ViewGroup и создание интерфейса",
      simple:"Экран похож на конструктор. Кнопка или текст — отдельная деталь (View). Контейнер — коробка (ViewGroup), в которую кладут другие детали.",
      detail:"Графический интерфейс Android — это дерево объектов View и ViewGroup. TextView, Button, EditText и ImageView — элементы View. LinearLayout, ConstraintLayout, FrameLayout и другие контейнеры располагают дочерние элементы. Интерфейс можно создавать кодом, XML или сочетанием способов. В ваших практических работах визуальные элементы нужно добавлять через Design/Palette, а Java-код использовать для логики.",
      steps:["Открой activity_main.xml и выбери Design.","Открой Palette и перетащи на экран TextView, EditText и Button.","Выбери каждый элемент и задай ему уникальный id в Attributes.","Проверь дерево Component Tree: элементы должны лежать внутри правильного контейнера.","Переключись в Split и посмотри, какой XML создал дизайнер."],
      code:["// Java не создаёт кнопку: она уже добавлена в XML через Palette.","// Java находит существующий элемент по его id:","Button saveButton = findViewById(R.id.saveButton);","TextView resultText = findViewById(R.id.resultText);"].join("\n"),
      mistakes:["Не путай View и ViewGroup.","Не создавай экран программно, когда задание требует Design/Palette.","Не используй одинаковые id у разных элементов одного макета."],
      exam:"Чем View отличается от ViewGroup? Приведи по два примера каждого."
    },
    {
      id:"l3", group:"Интерфейс: элементы и разметка", title:"Лекция 3. Размеры, dp, sp, ширина, высота и отступы",
      simple:"dp помогает кнопке выглядеть примерно одинаково на разных телефонах. sp нужен для размера букв. Margin — расстояние снаружи элемента, padding — свободное место внутри.",
      detail:"Экранные устройства имеют разную плотность пикселей. Поэтому для размеров интерфейса применяют dp, а для размера текста — sp. В layout_width и layout_height часто используют match_parent, wrap_content и фиксированное значение в dp. Для внешнего отступа служит layout_margin, для внутреннего — padding. Если Java API требует физические пиксели, значение dp преобразуют через TypedValue.applyDimension(), но для обычной разметки достаточно задавать dp в Attributes.",
      steps:["Выдели элемент в Design и открой Attributes.","Задай layout_width и layout_height: например wrap_content или match_parent.","В поле layout_margin задай внешний отступ, в padding — внутренний.","Для шрифта используй sp, для размеров и отступов — dp.","Проверь макет в Preview с разными размерами экранов."],
      code:["// Получить введённый размер в пикселях, если API требует px:","float px = TypedValue.applyDimension(","    TypedValue.COMPLEX_UNIT_DIP, 60,","    getResources().getDisplayMetrics()"," );"].join("\n"),
      mistakes:["Не задавай размеры интерфейса в px без причины.","Не путай match_parent (занять доступное место родителя) с wrap_content (под размер содержимого).","Не используй sp для отступов."],
      exam:"Расскажи разницу между dp и sp, match_parent и wrap_content, margin и padding."
    },
    {
      id:"l4", group:"Интерфейс: элементы и разметка", title:"Лекция 4. ConstraintLayout и Gravity",
      simple:"ConstraintLayout помогает закрепить кнопку относительно краёв экрана или других элементов. Это похоже на указание: верх кнопки должен быть под заголовком, а левый край — у левого края экрана.",
      detail:"ConstraintLayout располагает View по ограничениям (constraints). Для нормального позиционирования каждому элементу нужны минимум одно горизонтальное и одно вертикальное ограничение. Ограничения могут ссылаться на parent или id соседнего элемента. 0dp в ширине/высоте означает Match Constraints: элемент растягивается между заданными ограничениями. Gravity выравнивает содержимое внутри View или детей внутри контейнера; layout_gravity управляет положением самого View в поддерживающем его родителе.",
      steps:["В Design выбери ConstraintLayout как корневой контейнер.","Перетащи элемент и закрепи его верхнюю и левую/правую стороны с помощью Constraint handles.","В Attributes проверь созданные layout_constraint... связи.","Для элемента, растянутого между двумя краями, задай соответствующий размер 0dp.","Используй Preview, чтобы проверить, что элементы не накладываются друг на друга."],
      code:["// Пример атрибутов ConstraintLayout в XML:","app:layout_constraintTop_toBottomOf=\"@id/titleText\"","app:layout_constraintStart_toStartOf=\"parent\"","app:layout_constraintEnd_toEndOf=\"parent\"","android:layout_width=\"0dp\""].join("\n"),
      mistakes:["Не оставляй элемент без вертикального или горизонтального ограничения.","Не воспринимай 0dp как нулевой размер: при constraints это растяжение между ними.","Не путай gravity и layout_gravity."],
      exam:"Почему в ConstraintLayout часто требуется минимум два ограничения — по горизонтали и вертикали?"
    },
    {
      id:"l5", group:"Интерфейс: элементы и разметка", title:"Лекция 5. Контейнеры LinearLayout, RelativeLayout, TableLayout, FrameLayout, GridLayout и ScrollView",
      simple:"Контейнеры раскладывают детали по-разному: в столбик, в ряд, по ячейкам или слоями. ScrollView добавляет прокрутку, когда всё не помещается на экран.",
      detail:"LinearLayout размещает элементы горизонтально или вертикально через orientation. layout_weight делит свободное пространство пропорционально весам; в направлении распределения обычно ставят размер 0dp. RelativeLayout позиционирует относительно родителя или соседних элементов. TableLayout раскладывает содержимое строками. GridLayout — по сетке. FrameLayout удобен как простой контейнер/слой. ScrollView позволяет прокручивать длинное содержимое и обычно содержит одного непосредственного ребёнка-контейнер.",
      steps:["Выбери корневой контейнер под задачу: столбик — LinearLayout vertical, ряд — horizontal, свободные связи — ConstraintLayout.","Перетащи элементы в контейнер в нужном порядке.","Если экран длинный, помести весь основной контейнер внутрь ScrollView.","Для равных долей в LinearLayout используй вес элементов и проверь размер по направлению распределения.","Посмотри Preview и измени ориентацию эмулятора."],
      code:["<!-- Пример весов для двух равных областей в вертикальном LinearLayout -->","<LinearLayout","    android:orientation=\"vertical\"","    android:layout_width=\"match_parent\"","    android:layout_height=\"match_parent\">","    <TextView android:layout_height=\"0dp\"","        android:layout_weight=\"1\"","        android:layout_width=\"match_parent\" />","    <TextView android:layout_height=\"0dp\"","        android:layout_weight=\"1\"","        android:layout_width=\"match_parent\" />","</LinearLayout>"].join("\n"),
      mistakes:["Не вкладывай много контейнеров без необходимости.","Не ставь ScrollView несколько непосредственных дочерних элементов — помести их в один контейнер.","Не используй layout_weight без понимания направления LinearLayout."],
      exam:"Когда выбрать LinearLayout, ConstraintLayout и ScrollView? Что делает layout_weight?"
    },
    {
      id:"l6", group:"Интерфейс: элементы и разметка", title:"Лекция 6. TextView, EditText и Button",
      simple:"TextView показывает надпись. EditText даёт человеку вводить текст. Button запускает действие после нажатия.",
      detail:"TextView выводит текст, EditText наследуется от TextView и позволяет его редактировать, Button — интерактивная кнопка. В XML можно задать text, hint, inputType, textSize, textColor, enabled и другие свойства. После добавления элементов через Palette задай id. В Java сначала найди их после setContentView(), затем читай или меняй значения и назначай слушатель.",
      steps:["Перетащи TextView, EditText и Button из Palette.","Для EditText задай hint и подходящий inputType: text, number, phone, textEmailAddress.","В Attributes установи id: например nameInput, saveButton, resultText.","В MainActivity после setContentView() получи View через findViewById().","Добавь обработчик кнопки и проверь пустой ввод."],
      code:["EditText nameInput = findViewById(R.id.nameInput);","Button saveButton = findViewById(R.id.saveButton);","TextView resultText = findViewById(R.id.resultText);","","saveButton.setOnClickListener(v -> {","    String name = nameInput.getText().toString().trim();","    if (name.isEmpty()) {","        nameInput.setError(\"Введите имя\");","        return;","    }","    resultText.setText(\"Привет, \" + name);","});"].join("\n"),
      mistakes:["Не вызывай findViewById() до setContentView().","Не сравнивай EditText напрямую со строкой: сначала вызови getText().toString().","Не забывай trim() и проверку пустого значения."],
      exam:"Напиши последовательность: получить текст из EditText, проверить его, вывести результат в TextView."
    },
    {
      id:"l7", group:"Интерфейс: элементы и разметка", title:"Лекция 7. Toast, Snackbar, CheckBox и ToggleButton",
      simple:"Toast — короткая подсказка. Snackbar — сообщение с возможной кнопкой действия. CheckBox позволяет выбрать несколько вариантов, ToggleButton переключает состояние включено/выключено.",
      detail:"Toast создают в Java через Toast.makeText(context, text, duration).show(). Snackbar появляется возле нижней части экрана и может иметь setAction(). CheckBox подходит для независимых флажков множественного выбора. ToggleButton хранит переключаемое состояние. Состояние CheckBox можно прочитать через isChecked(), а событие — через OnCheckedChangeListener.",
      steps:["Добавь CheckBox и ToggleButton через Palette, назначь id.","Для сообщения используй существующую кнопку и обработчик setOnClickListener().","В Java прочитай состояние через isChecked().","Если нужно действие в самом сообщении, используй Snackbar.setAction().","Проверь сценарии: включено, выключено, несколько отмеченных флажков."],
      code:["CheckBox waterCheck = findViewById(R.id.waterCheck);","Button showButton = findViewById(R.id.showButton);","","showButton.setOnClickListener(v -> {","    if (waterCheck.isChecked()) {","        Toast.makeText(this, \"Полив отмечен\", Toast.LENGTH_SHORT).show();","    } else {","        Toast.makeText(this, \"Поставьте отметку\", Toast.LENGTH_SHORT).show();","    }","});"].join("\n"),
      mistakes:["Toast создаётся в Java, а не размещается в XML.","CheckBox не ограничивает выбор одним пунктом — для одного выбора используй RadioGroup.","Не забывай вызвать show() у Toast и Snackbar."],
      exam:"Сравни Toast и Snackbar. Чем CheckBox отличается от RadioButton?"
    },
    {
      id:"l8", group:"Интерфейс: элементы и разметка", title:"Лекция 8. RadioButton, DatePicker, TimePicker и SeekBar",
      simple:"RadioButton — выбор только одного ответа из группы. DatePicker выбирает дату, TimePicker — время, SeekBar — значение на шкале.",
      detail:"RadioButton помещают внутрь RadioGroup, который гарантирует один выбранный вариант. Слушатель OnCheckedChangeListener сообщает id выбранного переключателя. DatePicker возвращает день, месяц и год; в старом API месяц считается от нуля. TimePicker выбирает время и может работать в 12- или 24-часовом формате. SeekBar позволяет выбрать число из диапазона и сообщает значение через OnSeekBarChangeListener.",
      steps:["Перетащи RadioGroup и несколько RadioButton из Palette; установи уникальные id.","Задай один пункт выбранным по умолчанию или обработай ситуацию без выбора.","Добавь DatePicker, TimePicker или SeekBar, если они нужны по условию.","В Attributes настрой min/max, шаг или формат времени, где эти свойства доступны.","В Java назначь слушатель и выведи выбранные значения на экран."],
      code:["RadioGroup fuelGroup = findViewById(R.id.fuelGroup);","fuelGroup.setOnCheckedChangeListener((group, checkedId) -> {","    if (checkedId == R.id.radioAi92) {","        // Выбран бензин АИ-92","    } else if (checkedId == R.id.radioAi95) {","        // Выбран бензин АИ-95","    }","});","","// В DatePicker месяцы в старом API: 0 = январь, 11 = декабрь.","int day = datePicker.getDayOfMonth();","int month = datePicker.getMonth();","int year = datePicker.getYear();"].join("\n"),
      mistakes:["Не помещай варианты одного выбора в разные RadioGroup.","Помни, что январь в DatePicker.getMonth() — 0.","Не путай значение SeekBar с текстом EditText: число нужно преобразовать/проверить."],
      exam:"Объясни, почему для выбора одного вида топлива лучше подходит RadioGroup, а не несколько CheckBox."
    },
    {
      id:"l9", group:"Ресурсы и оформление", title:"Лекция 9. Ресурсы Android и их назначение",
      simple:"Ресурсы — это всё, что приложение использует кроме Java-кода: картинки, надписи, макеты, меню, цвета, стили и звуки.",
      detail:"Ресурсы находятся в res. Часто используемые каталоги: layout — XML-экраны; drawable — изображения и графические XML; mipmap — иконки приложения; values — strings, colors, dimens, styles и themes; menu — меню; raw — аудио/видео и файлы; xml — произвольные XML. После сборки Android генерирует класс R с идентификаторами ресурсов. В Java ресурс доступен как R.string.name или R.drawable.picture, в XML — через @string/name или @drawable/picture.",
      steps:["Открой app → res в Project view.","Для нового ресурса щёлкни правой кнопкой по нужному каталогу.","Создай файл нужного типа через New → Android Resource File или Value Resource File.","Дай ресурсу имя маленькими буквами и подчёркиваниями.","Используй его по ссылке @type/name в XML или R.type.name в Java."],
      code:["// Java: получить строковый ресурс","String title = getString(R.string.app_title);","","// XML: сослаться на ресурс","android:text=\"@string/app_title\"","android:src=\"@drawable/plant_photo\""].join("\n"),
      mistakes:["Не пиши русские фразы прямо во всех XML-атрибутах — выноси повторяющийся текст в strings.xml.","Имя ресурса обычно состоит из маленьких латинских букв, цифр и подчёркиваний.","R создаётся автоматически: не редактируй его вручную."],
      exam:"Назови назначение папок layout, drawable, values, menu и raw."
    },
    {
      id:"l10", group:"Ресурсы и оформление", title:"Лекция 10. Строковые ресурсы, форматирование и plurals",
      simple:"strings.xml — словарь надписей приложения. Вместо того чтобы писать одну надпись в пяти местах, мы даём ей имя и используем это имя.",
      detail:"Строки объявляют внутри resources в res/values/strings.xml. В XML ссылка имеет вид @string/name, из Java ресурс получают getString(R.string.name). Форматируемая строка принимает параметры, например %1$s — строка, %2$d — целое число. Plurals задаёт разные формы текста в зависимости от количества: 1 растение, 2 растения, 5 растений. Ресурсы удобно переводить, не меняя Java-код.",
      steps:["Открой res/values/strings.xml.","Добавь string с понятным name и текстом.","В Design выбери надпись и задай Text через ресурс @string/....","Если текст зависит от числа, создай plural resource.","Проверь, что приложение отображает корректный текст на разных экранах."],
      code:["<resources>","    <string name=\"app_title\">Мои растения</string>","    <string name=\"welcome\">Привет, %1$s!</string>","    <plurals name=\"plants_count\">","        <item quantity=\"one\">%d растение</item>","        <item quantity=\"few\">%d растения</item>","        <item quantity=\"many\">%d растений</item>","        <item quantity=\"other\">%d растения</item>","    </plurals>","</resources>","","String message = getString(R.string.welcome, userName);"].join("\n"),
      mistakes:["Не используй один и тот же id ресурса для разных значений.","В форматируемой строке число и строка имеют разные спецификаторы.","Для plural используй getQuantityString(), а не обычный getString()."],
      exam:"Что означает %1$s? Для чего предназначен plurals?"
    },
    {
      id:"l11", group:"Ресурсы и оформление", title:"Лекция 11. Цвета и изображения",
      simple:"Цвета лучше хранить в colors.xml, а изображения — в drawable. ImageView показывает картинку на экране.",
      detail:"Цветовые ресурсы хранятся в res/values/colors.xml и применяются как @color/name. Для изображения добавляют png или jpg в res/drawable, затем назначают его ImageView через android:src или из Java через setImageResource(). scaleType определяет, как картинка помещается в границы ImageView: fitCenter сохраняет пропорции и показывает целиком, centerCrop заполняет область с обрезкой краёв, fitXY растягивает по обеим осям.",
      steps:["Создай colors.xml в res/values и добавь цветовые ресурсы.","Скопируй изображение в res/drawable, имя файла сделай строчными латинскими буквами.","Перетащи ImageView из Palette.","В Attributes назначь src и scaleType.","Проверь, не растянулось ли изображение и читается ли текст на фоне."],
      code:["<resources>","    <color name=\"plant_green\">#2E7D32</color>","    <color name=\"screen_background\">#F4F7F1</color>","</resources>","","// Java: поменять картинку существующего ImageView","ImageView photo = findViewById(R.id.plantPhoto);","photo.setImageResource(R.drawable.ficus);"].join("\n"),
      mistakes:["Не используй пробелы и кириллицу в имени файла drawable.","Не путай src изображения с background контейнера.","centerCrop может обрезать края: для целого фото чаще подходит fitCenter."],
      exam:"Где хранить картинку? Как задать цветовой ресурс? Чем fitCenter отличается от centerCrop?"
    },
    {
      id:"l12", group:"Ресурсы и оформление", title:"Лекция 12. Стили и темы приложения",
      simple:"Стиль — набор одинаковых настроек для нескольких элементов. Тема — общий внешний вид приложения или экрана.",
      detail:"Стиль style описывает повторяющиеся атрибуты виджета: размер текста, цвет, отступы и другие свойства. Его определяют в res/values/styles.xml и подключают через style=@style/Name. Тема — набор атрибутов для приложения, Activity или части интерфейса; обычно указывается в AndroidManifest.xml через android:theme. Наследование через parent позволяет взять готовую основу и изменить только нужные свойства.",
      steps:["Создай Value Resource File в res/values, например styles.xml.","Добавь элемент style с name и набором item.","Применяй стиль к нескольким похожим View в Attributes.","Если меняешь общий облик, открой themes.xml.","Проверь android:theme в Manifest и запусти приложение."],
      code:["<resources>","    <style name=\"PlantTitle\">","        <item name=\"android:textSize\">22sp</item>","        <item name=\"android:textStyle\">bold</item>","        <item name=\"android:textColor\">@color/plant_green</item>","    </style>","</resources>","","<!-- В разметке существующего TextView -->","style=\"@style/PlantTitle\""].join("\n"),
      mistakes:["Не копируй один и тот же набор атрибутов десятки раз.","Не путай стиль отдельного элемента с темой всего приложения.","Не меняй тему и не удаляй базовую тему без проверки совместимости."],
      exam:"В чём разница между style и theme? Где они обычно хранятся?"
    },
    {
      id:"l13", group:"Activity и навигация", title:"Лекция 13. Activity, жизненный цикл и AndroidManifest.xml",
      simple:"Activity — экран приложения. Android сам управляет тем, когда экран создаётся, показывается, временно скрывается и закрывается.",
      detail:"Типичный запуск: onCreate() → onStart() → onResume(). При потере фокуса вызывается onPause(); когда экран полностью скрывается — onStop(). При возвращении остановленной Activity обычно идут onRestart() → onStart() → onResume(). При завершении вызываются onPause() → onStop() → onDestroy(), если процесс и экран действительно уничтожаются. Manifest объявляет компоненты, разрешения, launcher Activity, тему и другие настройки. Система может уничтожить процесс, поэтому важное состояние нужно сохранять.",
      steps:["Создай Activity через New → Activity → Empty Views Activity.","Проверь автоматическую запись новой Activity в AndroidManifest.xml.","В MainActivity найди onCreate() и установи макет через setContentView().","Добавь Log.d() в основные lifecycle callbacks и посмотри порядок в Logcat.","Проверь запуск, сворачивание через Home, возврат и завершение через Back."],
      code:["@Override","protected void onCreate(Bundle savedInstanceState) {","    super.onCreate(savedInstanceState);","    setContentView(R.layout.activity_main);","    Log.d(\"LIFE\", \"onCreate\");","}","","@Override","protected void onPause() {","    super.onPause();","    Log.d(\"LIFE\", \"onPause\");","}"].join("\n"),
      mistakes:["Не считай onDestroy() гарантированным уведомлением перед каждым завершением процесса.","Не выполняй долгие операции на главном UI-потоке.","Не забывай объявлять компоненты и нужные разрешения в Manifest."],
      exam:"Назови порядок callbacks при запуске Activity и при её полном скрытии."
    },
    {
      id:"l14", group:"Activity и навигация", title:"Лекция 14. Intent и запуск другой Activity",
      simple:"Intent — записка для Android: какой экран нужно открыть и какие данные, возможно, передать.",
      detail:"Явный Intent указывает конкретный класс Activity. Для запуска используется startActivity(intent). Новая Activity появляется поверх предыдущей в back stack; нажатие Back обычно возвращает к предыдущей. Main/Launcher Activity имеет intent-filter с ACTION_MAIN и CATEGORY_LAUNCHER. Для собственного экрана обычно достаточно явного Intent.",
      steps:["Создай SecondActivity через New → Activity → Empty Views Activity.","Положи на первый экран кнопку через Palette и задай id openButton.","В MainActivity найди кнопку через findViewById().","Внутри OnClickListener создай Intent и вызови startActivity().","Запусти приложение, перейди на второй экран и вернись кнопкой Back."],
      code:["Button openButton = findViewById(R.id.openButton);","openButton.setOnClickListener(v -> {","    Intent intent = new Intent(MainActivity.this, SecondActivity.class);","    startActivity(intent);","});"].join("\n"),
      mistakes:["Не вызывай конструктор Activity самостоятельно через new.","Не забывай, что класс Activity должен быть объявлен в Manifest.","Не используй startService() для запуска экрана."],
      exam:"Напиши код, который открывает SecondActivity по нажатию кнопки."
    }
  ]
};