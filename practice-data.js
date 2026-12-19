window.ANDROID_GUIDE.practices = [
  {
    id:"p8-12", title:"Практики 8.1–8.2. Список покупок и переходы между экранами", level:"Начальный", sourceNote:"Описание восстановлено по найденному локальному проекту Lab8Android; отдельные презентации 8.1 и 8.2 среди файлов не обнаружены.",
    goal:"Собрать список покупок, считать введённые значения, посчитать общую сумму и показать результат на другом экране.",
    simple:"Главный экран принимает товар, цену и количество. По кнопке добавления данные попадают в список. По другой кнопке открывается экран результата.",
    designer:["Создай Empty Views Activity на Java.","Через Design/Palette добавь EditText для товара, цены и количества, две кнопки и область вывода.","Создай вторую Empty Views Activity с названием Result.","На экране результата добавь ListView или TextView для списка и суммы.","В Attributes назначь IDs всем полям и кнопкам."],
    steps:["В MainActivity получи значения всех EditText через getText().toString().trim().","Проверь, что товар не пустой, цена и количество — корректные числа.","Посчитай стоимость позиции: цена × количество. Сохрани описание позиции в ArrayList.","Очисти поля, если добавление прошло успешно.","При переходе на Result создай Intent, передай список и итоговую сумму через putExtra().","В Result получи extras и покажи товары и сумму."],
    code:["ArrayList<String> products = new ArrayList<>();","double total = 0;","","String title = productInput.getText().toString().trim();","try {","    double price = Double.parseDouble(priceInput.getText().toString());","    int count = Integer.parseInt(countInput.getText().toString());","    if (title.isEmpty() || price < 0 || count <= 0) return;","    double lineTotal = price * count;","    products.add(title + \" — \" + count + \" шт. = \" + lineTotal);","    total += lineTotal;","} catch (NumberFormatException e) {","    Toast.makeText(this, \"Проверьте цену и количество\", Toast.LENGTH_SHORT).show();","}","","Intent intent = new Intent(this, ResultActivity.class);","intent.putStringArrayListExtra(\"products\", products);","intent.putExtra(\"sum\", total);","startActivity(intent);"].join("\n"),
    explain:["ArrayList хранит несколько позиций, а не только одну строку.","double подходит для учебного примера цены, но денежные суммы в реальных приложениях лучше хранить в минимальных денежных единицах (например, копейках) или BigDecimal.","extras — это данные, которые передаются вместе с Intent."],
    mistakes:["Не используй parseInt() для цены с дробной частью.","Проверяй пустые строки до преобразования числа.","Не забывай одинаково написать ключи extras в отправителе и получателе."],
    check:"Сможешь ли ты объяснить, чем putStringArrayListExtra() отличается от putExtra()?"
  },
  {
    id:"p8-3", title:"Практика 8.3. Дополнительные Activity и Options Menu", level:"Начальный", sourceNote:"По презентации практической работы 8.3.",
    goal:"Добавить к приложению несколько экранов Guide и Credits, меню для открытия этих экранов и возврат назад.",
    simple:"Пользователь открывает меню, выбирает «Справка» или «Об авторе», попадает на отдельный экран. Кнопка или Back возвращает его на предыдущий экран.",
    designer:["Создай Activity Guide и Credits через New → Activity → Empty Views Activity.","Для каждого экрана перетащи TextView и кнопку «Назад» через Palette.","Создай XML-ресурс меню: правый клик res → New → Android Resource File → Resource Type Menu.","В main_menu.xml создай пункты помощи и информации, укажи для каждого android:id и android:title.","IDs кнопок и полей назначай в Attributes."],
    steps:["В onCreateOptionsMenu() подключи main_menu.xml через getMenuInflater().inflate().","В onOptionsItemSelected() получи item.getItemId().","Для выбранного пункта создай явный Intent и открой Guide или Credits.","Для возврата из дополнительного Activity вызови finish().","Запусти приложение и проверь оба пункта меню."],
    code:["@Override","public boolean onCreateOptionsMenu(Menu menu) {","    getMenuInflater().inflate(R.menu.main_menu, menu);","    return true;","}","","@Override","public boolean onOptionsItemSelected(MenuItem item) {","    int id = item.getItemId();","    if (id == R.id.action_guide) {","        startActivity(new Intent(this, GuideActivity.class));","        return true;","    }","    if (id == R.id.action_credits) {","        startActivity(new Intent(this, CreditsActivity.class));","        return true;","    }","    return super.onOptionsItemSelected(item);","}","","// Кнопка возврата на дополнительном экране","backButton.setOnClickListener(v -> finish());"].join("\n"),
    explain:["res/menu хранит описание меню, а не код реакции на выбор.","onCreateOptionsMenu() создаёт вид меню.","onOptionsItemSelected() обрабатывает нажатие по конкретному пункту.","finish() закрывает текущую Activity и обычно показывает предыдущую из back stack."],
    mistakes:["Не забывай создать папку menu через тип ресурса Menu.","Не путай ID пункта меню с ID TextView.","Не запускай MainActivity заново для возврата, если предыдущая уже находится в back stack."],
    check:"Какой метод создаёт меню, а какой ловит выбор его пункта?"
  },
  {
    id:"p9-1", title:"Практика 9.1. AZS001 — расчёт топлива и выручки", level:"Начальный", sourceNote:"По презентации 9.1 и найденному примеру Java/XML для AZS001.",
    goal:"Пользователь выбирает вид топлива, вводит количество литров, а приложение считает стоимость заправки, объём и выручку.",
    simple:"Выбери топливо, введи литры, нажми кнопку. Программа умножит количество литров на цену за литр и покажет сумму.",
    designer:["На главном экране добавь RadioGroup с RadioButton для каждого вида топлива.","Добавь EditText для объёма литров с inputType=numberDecimal.","Добавь кнопку «Рассчитать», подписи и TextView для результата.","Добавь TextView или отдельный экран для отчёта.","Задай IDs через Attributes; для выбора одного топлива используй именно RadioGroup."],
    steps:["В RadioGroup установи OnCheckedChangeListener или считай выбранный ID при нажатии кнопки.","По ID выбранного RadioButton определи цену за литр.","Преобразуй строку из EditText в double через Double.parseDouble() внутри try-catch.","Проверь, что объём больше нуля.","Посчитай cost = liters * pricePerLiter.","Обнови выручку/объём по выбранному топливу и покажи итог."],
    code:["double liters;","try {","    liters = Double.parseDouble(litersInput.getText().toString().trim());","} catch (NumberFormatException e) {","    litersInput.setError(\"Введите число литров\");","    return;","}","if (liters <= 0) {","    litersInput.setError(\"Объём должен быть больше нуля\");","    return;","}","","double pricePerLiter = selectedFuelPrice; // цена берётся из условия задания","double cost = liters * pricePerLiter;","totalRevenue += cost;","resultText.setText(\"К оплате: \" + cost);"].join("\n"),
    explain:["RadioGroup обеспечивает единственный выбранный тип топлива.","Цены задаются согласно условию работы; не подставляй выдуманные значения.","Для отчёта отдельно храни объём и выручку каждого вида топлива, а также общий итог."],
    mistakes:["Не принимай литры за целое число, если разрешены дробные значения.","Не считай итог до проверки того, что топливо выбрано.","Не прибавляй сумму в общую выручку дважды при повторном нажатии."],
    check:"Пользователь ввёл 12,5 литра. Почему double здесь удобнее int?"
  },
  {
    id:"p9-2", title:"Практика 9.2. AZS001 — модель FuelInfo, ArrayList и отчёт", level:"Средний", sourceNote:"По презентации 9.2.",
    goal:"Вынести данные заправки в отдельный класс FuelInfo, накапливать объекты и показывать их на отдельном экране.",
    simple:"Каждая заправка — отдельная карточка с топливом, литрами и суммой. Карточки складываются в список и передаются на экран отчёта.",
    designer:["В MainActivity оставь выбор топлива, ввод литров и кнопку добавления заправки.","Создай Activity ActivityViewInfo с ListView и TextView для общей суммы.","При необходимости добавь отдельный XML для строки отчёта.","Задай IDs в Attributes."],
    steps:["Создай Java Class FuelInfo с полями и конструктором.","Добавь getters/setters и toString(); последний помогает вывести понятное описание объекта.","В MainActivity создай ArrayList<FuelInfo>.","При успешной заправке создай новый FuelInfo и добавь его в список.","Передай список в Activity отчёта через Intent; в учебном примере класс может реализовывать Serializable.","На экране отчёта подключи ArrayAdapter или собственный Adapter и посчитай сумму."],
    code:["public class FuelInfo implements Serializable {","    private String fuelName;","    private double liters;","    private double price;","","    public FuelInfo(String fuelName, double liters, double price) {","        this.fuelName = fuelName;","        this.liters = liters;","        this.price = price;","    }","    public double getTotal() { return liters * price; }","    @Override public String toString() {","        return fuelName + \": \" + liters + \" л — \" + getTotal();","    }","}","","// Передача списка","Intent intent = new Intent(this, ActivityViewInfo.class);","intent.putExtra(\"records\", records);","startActivity(intent);"].join("\n"),
    explain:["FuelInfo — модель данных, то есть класс одной заправки.","ArrayList<FuelInfo> хранит много заправок.","Adapter связывает объекты списка и строки ListView.","В задании курса используется Serializable; для крупных/современных обменов лучше подбирать подходящий механизм передачи."],
    mistakes:["Не передавай только один последний объект вместо всего списка.","Не забывай считать общую сумму по всем FuelInfo.","Не делай toString() слишком коротким, иначе строка отчёта будет непонятной."],
    check:"Для чего FuelInfo нужен как отдельный класс, если можно хранить всё в нескольких массивах?"
  },
  {
    id:"p10", title:"Практика 10. ListView и обработчик выбора элемента", level:"Начальный", sourceNote:"По презентации практической работы 10.",
    goal:"Показать список стран и при выборе страны отобразить её флаг.",
    simple:"На экране список стран. Нажми на страну — приложение покажет картинку её флага.",
    designer:["Добавь ListView и ImageView через Palette.","Добавь изображения флагов в res/drawable.","Назначь IDs countryList и flagImage в Attributes.","Проверь, что ImageView виден и не перекрывает список."],
    steps:["Подготовь набор данных: название страны и ID картинки.","Создай ArrayAdapter или собственный адаптер.","Установи адаптер через setAdapter().","Подключи setOnItemClickListener().","Внутри обработчика возьми выбранный объект по position и установи изображение в ImageView."],
    code:["listView.setOnItemClickListener((parent, view, position, id) -> {","    Country selected = countries.get(position);","    flagImage.setImageResource(selected.getFlagResourceId());","    selectedText.setText(selected.getName());","});"].join("\n"),
    explain:["OnItemClickListener — слушатель нажатия по строке списка.","position показывает индекс выбранной строки, начиная с нуля.","setImageResource() назначает картинку существующему ImageView."],
    mistakes:["Не перепутай позицию списка с ID ресурса картинки.","Убедись, что список и массив данных идут в одинаковом порядке.","Не назначай обработчик отдельной кнопке, если требуется выбор строки списка."],
    check:"Что сообщает параметр position в onItemClick()?"
  },
  {
    id:"p11-1", title:"Практика 11.1. Пассажиры и AlertDialog", level:"Начальный", sourceNote:"По презентации практической работы 11.1.",
    goal:"Получить сведения о маршруте, категории пассажира и времени ожидания, показать диалог подтверждения или выбора действия.",
    simple:"Приложение задаёт пассажиру вопросы, показывает введённую информацию и предлагает подтвердить её, отменить или исправить.",
    designer:["Добавь элементы для ввода маршрута/данных пассажира.","Для вариантов категории используй RadioGroup и RadioButton.","Добавь EditText для времени ожидания и кнопку подтверждения.","Для результата используй TextView или список."],
    steps:["Считай значения полей и выбранную категорию.","Проверь, что обязательные данные заполнены.","Создай AlertDialog.Builder(this).","Задай заголовок и сообщение.","Добавь положительную, отрицательную и при необходимости нейтральную кнопку.","В обработчиках кнопок выполни соответствующие действия."],
    code:["new AlertDialog.Builder(this)","    .setTitle(\"Подтверждение\")","    .setMessage(\"Добавить пассажира?\")","    .setPositiveButton(\"Да\", (dialog, which) -> {","        // Сохранить введённые данные","    })","    .setNegativeButton(\"Нет\", (dialog, which) -> {","        // Отменить добавление","    })","    .setNeutralButton(\"Исправить\", (dialog, which) -> {","        // Вернуться к вводу и исправить данные","    })","    .show();"].join("\n"),
    explain:["AlertDialog — окно для сообщения и выбора действия.","Positive обычно подтверждает, Negative отменяет, Neutral выполняет дополнительное действие.","Важно выполнять сохранение только в том обработчике, который подтверждает добавление."],
    mistakes:["Не сохраняй объект до подтверждения, если задача требует подтверждение.","Не делай все три кнопки одинаковыми по смыслу.","Не забывай проверять поля до показа диалога."],
    check:"Какую кнопку диалога выбрать, если пользователь хочет вернуться и исправить данные?"
  },
  {
    id:"p11-2", title:"Практика 11.2. Класс Passenger и список объектов", level:"Средний", sourceNote:"По презентации практической работы 11.2.",
    goal:"Создать модель Passenger, добавить пассажиров в ArrayList только после положительного подтверждения и вывести список.",
    simple:"Один Passenger — это один пассажир с набором свойств. Список ArrayList хранит всех добавленных пассажиров.",
    designer:["Создай экран с EditText, RadioButton/RadioGroup и кнопкой добавления.","Добавь ListView для списка пассажиров.","В Attributes назначь каждому полю уникальный id.","Если нужно, подготовь макет отдельной строки пассажира."],
    steps:["Создай класс Passenger с полями, конструктором и методами доступа.","Считай данные из EditText/RadioButton и проверь корректность.","Создай AlertDialog с тремя кнопками.","Только в положительном обработчике создай Passenger и добавь его в ArrayList.","После добавления обнови Adapter.","Для отрицательного обработчика очисти поля, для нейтрального оставь ввод для исправления, как требует сценарий работы."],
    code:["ArrayList<Passenger> passengers = new ArrayList<>();","","new AlertDialog.Builder(this)","    .setTitle(\"Добавить пассажира?\")","    .setPositiveButton(\"Добавить\", (d, w) -> {","        Passenger p = new Passenger(name, category, waitMinutes);","        passengers.add(p);","        adapter.notifyDataSetChanged();","    })","    .setNegativeButton(\"Очистить\", (d, w) -> clearInputs())","    .setNeutralButton(\"Исправить\", (d, w) -> { /* оставить поля */ })","    .show();"].join("\n"),
    explain:["Модель Passenger объединяет несколько свойств одного человека.","ArrayList<Passenger> — коллекция объектов, а не только текстовых строк.","notifyDataSetChanged() просит адаптер перерисовать данные после изменения списка."],
    mistakes:["Не добавляй Passenger до нажатия положительной кнопки.","Не обновляй TextView вручную вместо изменения источника данных.","Не теряй поля объекта при создании следующего пассажира."],
    check:"Когда именно нужно выполнять passengers.add(p)?"
  },
  {
    id:"p11-3", title:"Практика 11.3. Отчёт и сохранение в текстовый файл", level:"Средний", sourceNote:"По презентации практической работы 11.3.",
    goal:"Передать список пассажиров в Activity отчётов, сформировать текст и сохранить его во внутреннее хранилище.",
    simple:"Экран отчёта показывает всех пассажиров. По команде «Сохранить» приложение спрашивает имя файла и записывает отчёт.",
    designer:["Создай Activity Reports и добавь в неё ListView/TextView.","Добавь пункт меню для перехода к отчётам.","Добавь диалог с EditText для имени файла.","В главном экране оставь список и кнопку/пункт меню перехода в отчёт."],
    steps:["Передай список пассажиров в Reports через Intent (в учебной работе модель может быть Serializable).","Сформируй строку отчёта из полей каждого Passenger.","Открой AlertDialog с EditText и запроси имя файла.","Проверь имя и добавь .txt, если расширение отсутствует.","Открой openFileOutput(filename, MODE_PRIVATE), запиши строку в UTF-8 и закрой поток.","Покажи сообщение об успехе или ошибке."],
    code:["String fileName = nameInput.getText().toString().trim();","if (fileName.isEmpty()) {","    nameInput.setError(\"Введите имя файла\");","    return;","}","if (!fileName.endsWith(\".txt\")) fileName += \".txt\";","","try (FileOutputStream out = openFileOutput(fileName, MODE_PRIVATE)) {","    out.write(reportText.getBytes(StandardCharsets.UTF_8));","    Toast.makeText(this, \"Отчёт сохранён\", Toast.LENGTH_SHORT).show();","} catch (IOException e) {","    Log.e(\"REPORT\", \"Ошибка записи\", e);","}"].join("\n"),
    explain:["Внутренний файл приложения хранится отдельно от общих файлов пользователя.","MODE_PRIVATE означает приватный файл приложения и перезапись при повторном открытии.","try-with-resources автоматически закрывает поток."],
    mistakes:["Не записывай файл с пустым именем.","Не забывай добавить расширение .txt.","Не проглатывай IOException — хотя бы запиши ошибку в Logcat и покажи сообщение."],
    check:"В какой каталог приложения попадёт файл, созданный через openFileOutput()?"
  },
  {
    id:"p12-1", title:"Практика 12.1. Users001 — регистрация, вход и SQLite", level:"Продвинутый", sourceNote:"По презентации практической работы 12.1.",
    goal:"Создать регистрацию и авторизацию пользователей с локальным хранением учётных записей в SQLite.",
    simple:"Регистрация записывает нового пользователя в базу. Вход ищет пользователя с таким логином и проверяет учётные данные.",
    designer:["Создай Activity Main, Registration, Login и Home.","Через Design/Palette нарисуй поля Nickname, Password, Email, Phone и кнопки.","В Password задай inputType textPassword.","На каждом экране задай уникальные IDs.","Не размещай SQL в XML: разметка отвечает только за вид."],
    steps:["Создай модель User с полями nickname, pass, email и phone.","Создай HelperDB extends SQLiteOpenHelper.","Определи имя и версию БД; в onCreate() создай таблицу users.","Для регистрации заполни ContentValues и вызови insert().","Для входа выполни параметризованный SELECT по nickname и проверь пароль.","При успешном входе открой Home через Intent."],
    code:["public class HelperDB extends SQLiteOpenHelper {","    public HelperDB(Context c) { super(c, \"users.db\", null, 1); }","    @Override public void onCreate(SQLiteDatabase db) {","        db.execSQL(\"CREATE TABLE users (_id INTEGER PRIMARY KEY AUTOINCREMENT, nickname TEXT UNIQUE, pass TEXT, email TEXT, phone TEXT)\");","    }","    @Override public void onUpgrade(SQLiteDatabase db, int oldV, int newV) {","        // Здесь обновляют структуру при смене версии","    }","}","","ContentValues values = new ContentValues();","values.put(\"nickname\", nickname);","values.put(\"pass\", password);","long id = db.insert(\"users\", null, values);"].join("\n"),
    explain:["SQLiteOpenHelper создаёт и открывает базу; onCreate() создаёт таблицы при первом создании.","ContentValues передаёт значения столбцов в insert()/update().","Cursor используется, чтобы прочитать найденные строки.","ВАЖНО: хранение пароля открытым текстом допустимо лишь для понимания старого учебного примера, но небезопасно для реального приложения. Пароли в настоящих системах хранят через безопасное хеширование."],
    mistakes:["Не путай успешную вставку и ошибку: insert() может вернуть -1.","Не храни реальные пароли в открытом виде.","Не делай запрос к БД без проверки, что Cursor содержит строку."],
    check:"Для чего нужны onCreate(), onUpgrade(), ContentValues и Cursor?"
  },
  {
    id:"p12-2", title:"Практика 12.2. Rent001 — добавление и показ объектов жилья", level:"Продвинутый", sourceNote:"По презентации практической работы 12.2.",
    goal:"Добавлять карточки жилья в SQLite и отображать их в ListView через собственный ApartAdapter.",
    simple:"Одна запись Apart описывает квартиру, дом или комнату. Пользователь добавляет жильё, база хранит его, а список показывает карточки.",
    designer:["Создай экран добавления с Spinner для типа жилья, EditText для цены и других чисел, SeekBar для диапазона, CheckBox/ToggleButton для флага.","Создай item_apart.xml с несколькими TextView для одной карточки.","Создай экран AllView с ListView.","Все элементы размещай через Design/Palette, IDs назначай в Attributes."],
    steps:["Создай модель Apart с полями типа, цены, этажа, коммунальных платежей и срока аренды.","Создай SQLiteOpenHelper и таблицу apart.","В форме добавления считай значения и проверь их.","Сохрани объект через ContentValues и insert().","Прочитай все записи Cursor-ом.","Создай ApartAdapter extends ArrayAdapter<Apart> и заполни карточки из item_apart.xml."],
    code:["ContentValues values = new ContentValues();","values.put(\"type\", selectedType);","values.put(\"rent\", rent);","values.put(\"floor\", floor);","values.put(\"utilities\", utilities);","values.put(\"months\", leaseMonths);","long id = db.insert(\"apart\", null, values);","","// После чтения записей","ApartAdapter adapter = new ApartAdapter(this, apartList);","listView.setAdapter(adapter);"].join("\n"),
    explain:["Spinner ограничивает поле фиксированными значениями, например квартира/дом/комната.","SeekBar подходит для выбора числа в диапазоне.","Кастомный Adapter отображает несколько полей одного объекта в одной карточке."],
    mistakes:["Не используй свободный EditText для значения, которое должно быть строго одним из вариантов.","Не забывай обновлять список после успешного добавления.","Не путай макет всей Activity и макет одной строки item_apart.xml."],
    check:"Почему тип недвижимости удобнее выбирать через Spinner?"
  },
  {
    id:"p12-3", title:"Практика 12.3. Rent001 — удаление, редактирование и поиск", level:"Продвинутый", sourceNote:"По презентации практической работы 12.3.",
    goal:"Удалять выбранную карточку, редактировать сохранённые значения и фильтровать объекты жилья по условиям.",
    simple:"Можно выбрать карточку жилья, изменить её, удалить после подтверждения или найти только те варианты, которые подходят по критериям.",
    designer:["Создай экран выбора/списка AllView.","Создай формы DeleteRecord и EditRecord с полями, соответствующими модели Apart.","Для поиска добавь Spinner/SeekBar/CheckBox под критерии задания.","Создай AlertDialog для подтверждения удаления.","Назначь IDs в Attributes."],
    steps:["Для удаления получи ID выбранного объекта и покажи AlertDialog.","Только после положительного ответа вызови db.delete(\"apart\", \"_id=?\", args).","Для редактирования передай ID выбранного объекта в EditRecord и предварительно заполни поля из БД.","После правки сформируй ContentValues и вызови update() с WHERE по ID.","Для поиска собери условия WHERE по фактически выбранным критериям.","Покажи результат через ApartAdapter."],
    code:["// Удаление одной выбранной записи","int deleted = db.delete(\"apart\", \"_id=?\",","    new String[]{String.valueOf(apartId)});","","// Обновление одной выбранной записи","ContentValues values = new ContentValues();","values.put(\"rent\", newRent);","values.put(\"floor\", newFloor);","int changed = db.update(\"apart\", values, \"_id=?\",","    new String[]{String.valueOf(apartId)});","","// Фильтр по выбранному типу","Cursor c = db.rawQuery(","    \"SELECT * FROM apart WHERE type=? AND rent<=?\",","    new String[]{selectedType, String.valueOf(maxRent)}"," );"].join("\n"),
    explain:["DELETE удаляет запись; UPDATE изменяет поля существующей записи; SELECT выбирает записи.","WHERE ограничивает изменение конкретной записью или группой подходящих записей.","Параметры ? + selectionArgs защищают запрос от неправильной сборки SQL из пользовательского текста."],
    mistakes:["Никогда не удаляй запись без подтверждения, если задание предполагает диалог.","Без WHERE update/delete могут затронуть все строки таблицы.","После изменения перечитай или обнови список, иначе на экране останутся старые значения."],
    check:"Почему запрос UPDATE без WHERE опасен? Что передают через selectionArgs?"
  }
];

window.ANDROID_GUIDE.extras = [
  {
    id:"x5", title:"Дополнительная лекция 5. Встроенные ContentProvider: чтение и добавление контактов",
    simple:"Android уже хранит контакты и даёт приложениям стандартный способ запросить их. Но сначала нужно спросить у пользователя разрешение.",
    detail:"Системные провайдеры дают доступ к структурированным данным: ContactsContract, CalendarContract, MediaStore, CallLog и другим. Клиент получает ContentResolver через getContentResolver(), передаёт URI и вызывает query(). Контакты читаются из ContactsContract.Contacts.CONTENT_URI. Результат — Cursor. Для чтения контактов требуется READ_CONTACTS в Manifest и runtime-разрешение с Android 6.0/API 23. Добавление устроено сложнее: создаётся RawContacts, затем связанная строка в Data через ContentValues.",
    designer:["Добавь кнопку «Показать контакты» и ListView через Palette.","Назначь IDs в Attributes.","Не пытайся рисовать контакты вручную: они приходят из системного провайдера."],
    steps:["Добавь uses-permission READ_CONTACTS в AndroidManifest.xml.","Перед запросом проверь разрешение через checkSelfPermission().","Если разрешения нет, вызови requestPermissions()/Activity Result API.","После согласия получи ContentResolver и вызови query() по ContactsContract.Contacts.CONTENT_URI.","Прочитай Cursor, закрой его и покажи список в адаптере.","Для добавления контакта используй RawContacts и Data с ContentValues; запроси WRITE_CONTACTS, если операция требует его."],
    code:["Uri uri = ContactsContract.Contacts.CONTENT_URI;","try (Cursor c = getContentResolver().query(","        uri, null, null, null, null)) {","    while (c != null && c.moveToNext()) {","        String name = c.getString(c.getColumnIndexOrThrow(","            ContactsContract.Contacts.DISPLAY_NAME","        ));","        names.add(name);","    }","}","","// В Manifest также добавляют:","<uses-permission android:name=\"android.permission.READ_CONTACTS\" />"].join("\n"),
    mistakes:["Запись разрешения в Manifest сама по себе не означает, что пользователь его выдал.","Не работай с Cursor после закрытия.","Запрашивай минимально необходимые разрешения и объясняй, зачем они нужны."],
    check:"Чем отличается объявление разрешения в Manifest от runtime-запроса?"
  },
  {
    id:"x6", title:"Дополнительная лекция 6. Создание собственного ContentProvider",
    simple:"Если приложению нужно открыть свои таблицы другим приложениям, оно может создать специальную дверь — ContentProvider. Другие программы обращаются к этой двери через ContentResolver.",
    detail:"В лекции создаётся таблица friends и цепочка FriendsContract → AppDatabase → AppProvider → MainActivity. Contract хранит URI и имена таблиц/полей. AppDatabase управляет SQLiteOpenHelper и выдаёт один экземпляр через Singleton. AppProvider наследуется от ContentProvider, различает URI всей таблицы и отдельной записи с помощью UriMatcher, реализует query(), insert(), update(), delete() и getType(). В Manifest внутри application регистрируется provider с android:name и android:authorities.",
    designer:["Для демонстрации создай Activity с полями ввода и списком друзей через Palette.","Назначь IDs экранным элементам.","Сам ContentProvider не является View и не помещается на экран."],
    steps:["Создай FriendsContract с authority, content URI, именами таблицы и колонок.","Создай AppDatabase extends SQLiteOpenHelper; в onCreate() создай таблицу friends.","Создай AppProvider extends ContentProvider.","В UriMatcher зарегистрируй URI friends и friends/#.","В query/insert/update/delete выбери таблицу/строку по типу URI.","Зарегистрируй provider в Manifest и вызывай его из клиента через getContentResolver()."],
    code:["// URI всего набора и одной записи","content://com.example.friends.provider/friends","content://com.example.friends.provider/friends/5","","// Запрос клиента","Cursor c = getContentResolver().query(","    FriendsContract.Friends.CONTENT_URI,","    null, null, null, \"name ASC\""," );","","// Manifest","<provider","    android:name=\".AppProvider\"","    android:authorities=\"com.example.friends.provider\"","    android:exported=\"false\" />"].join("\n"),
    mistakes:["Authority в URI и Manifest должны совпадать.","Не перепутай URI всей таблицы и URI конкретной записи.","Не выставляй exported=true без понимания доступа и разрешений."],
    check:"Для чего нужен UriMatcher? Что означает символ # в пути friends/#?"
  },
  {
    id:"x7", title:"Дополнительная лекция 7. JSON с Gson, JSONHelper и локальным файлом",
    simple:"JSON — это аккуратный текст с данными. Gson умеет превратить Java-объекты в этот текст, сохранить его в файл и затем собрать объекты обратно.",
    detail:"В лекции используется библиотека Gson. Зависимость добавляется в app/build.gradle в dependencies. Модель User описывает пользователя, DataItems содержит List<User>, а JSONHelper отвечает за сохранение и чтение файла data.json. Сохранение выполняется во внутреннее хранилище через openFileOutput(FILE_NAME, MODE_PRIVATE), Gson.toJson() сериализует объект. Чтение выполняется через openFileInput() и Gson.fromJson(). MainActivity связывает List<User> с ListView через ArrayAdapter и обновляет отображение после добавления.",
    designer:["В app/src/main/res/layout/activity_main.xml перетащи EditText для имени и других полей.","Добавь кнопки «Добавить», «Сохранить», «Открыть» и ListView.","Назначь IDs через Attributes.","Экран рисуем в Design; Gson и файловая логика пишутся в Java."],
    steps:["Добавь Gson dependency в dependencies файла app/build.gradle и нажми Sync Now.","Создай User с полями и конструктором.","Создай DataItems с полем List<User> users.","Создай JSONHelper с константой FILE_NAME = \"data.json\".","Для записи вызови Gson.toJson(dataItems) и запиши текст в файл.","Для чтения открой файл, передай Reader в Gson.fromJson() и восстанови список.","После добавления User вызови adapter.notifyDataSetChanged()."],
    code:["// Пример зависимости курса (сверь версию с материалом преподавателя)","implementation(\"com.google.code.gson:gson:2.15.0\")","","Gson gson = new Gson();","DataItems data = new DataItems(users);","String json = gson.toJson(data);","","try (FileOutputStream out = openFileOutput(\"data.json\", MODE_PRIVATE)) {","    out.write(json.getBytes(StandardCharsets.UTF_8));","}","","try (FileInputStream in = openFileInput(\"data.json\");","     InputStreamReader reader = new InputStreamReader(in, StandardCharsets.UTF_8)) {","    DataItems restored = gson.fromJson(reader, DataItems.class);","    users.clear();","    users.addAll(restored.getUsers());","    adapter.notifyDataSetChanged();","}"].join("\n"),
    mistakes:["Не добавляй зависимость в build.gradle верхнего уровня вместо модуля app.","Не сохраняй список только в переменной: после закрытия приложения она исчезнет.","После чтения проверь, что restored и restored.getUsers() не null.","Не путай JSON-библиотеку Gson с SQLite: JSON — формат файла, SQLite — база данных."],
    check:"Что делают Gson.toJson() и Gson.fromJson()? Зачем DataItems оборачивает List<User>?"
  }
];

window.ANDROID_GUIDE.project = {
  title:"Большая практическая задача экзамена. PlantCare — приложение ухода за растениями",
  simple:"Приложение хранит список растений, напоминает о поливе, позволяет изменить расписание, поделиться советом и сохранить резервную копию.",
  workflow:["1. Создать главный экран и список растений.","2. Создать модель Plant и RecyclerView.Adapter.","3. Загрузить стартовый JSON только при пустой базе.","4. Сохранить растения в SQLite и показывать их из базы.","5. По нажатию открывать экран PlantDetailActivity и передавать ID растения.","6. Изменять интервал полива и дату последнего полива, затем обновлять SQLite.","7. Проверять срок полива и показывать уведомление.","8. Добавить действие «Поделиться» через Intent.ACTION_SEND.","9. Экспортировать все растения в JSON-файл."],
  connections:["Plant.java — опирается на модели FuelInfo, Passenger и Apart.","RecyclerView — опирается на ListView/Adapter, но использует Adapter и ViewHolder.","SQLite — опирается на практики 12.1–12.3.","JSON — опирается на дополнительную лекцию 7 и Gson.","Уведомления/Service — опираются на лекцию 27.","Intent.ACTION_SEND — опирается на тему Intent и передачу данных.","Запись резервной копии — опирается на лекцию 23 о файлах."],
  code:["// Передать выбранный ID растения в экран деталей","Intent intent = new Intent(this, PlantDetailActivity.class);","intent.putExtra(\"plant_id\", plant.getId());","startActivity(intent);","","// Поделиться советом с другими приложениями","Intent share = new Intent(Intent.ACTION_SEND);","share.setType(\"text/plain\");","share.putExtra(Intent.EXTRA_TEXT, plant.getName() + \": \" + plant.getCareDescription());","startActivity(Intent.createChooser(share, \"Поделиться советом\"));"].join("\n"),
  caution:"Для реального приложения уведомления требуют учитывать актуальные ограничения Android, разрешение на уведомления и ограничения фоновой работы. Для экзамена сначала отработай последовательность и код, показанные в лекциях."
};

window.ANDROID_GUIDE.glossary = [
  ["Activity","Экран приложения. Управляет своим интерфейсом и жизненным циклом."],
  ["Adapter","Посредник между набором данных и виджетом списка."],
  ["AndroidManifest.xml","Файл описания приложения: компоненты, разрешения и настройки."],
  ["ArrayList","Коллекция, которая хранит несколько объектов в порядке добавления."],
  ["ContentProvider","Компонент, предоставляющий структурированные данные через стандартный URI-интерфейс."],
  ["ContentResolver","Объект-клиент, через который вызывают query/insert/update/delete у ContentProvider."],
  ["ContentValues","Набор пар «имя столбца — значение» для SQLite и ContentProvider."],
  ["Context","Доступ к ресурсам, системным службам, файлам и операциям Android."],
  ["Cursor","Указатель на строки, возвращённые запросом к базе данных или provider."],
  ["dp и sp","dp применяют для размеров элементов, sp — для размера текста."],
  ["Fragment","Модуль интерфейса и поведения внутри Activity."],
  ["Gson","Библиотека для преобразования Java-объектов в JSON и обратно."],
  ["Gradle","Система сборки проекта и управления зависимостями."],
  ["Intent","Сообщение-запрос для запуска компонента или передачи данных."],
  ["JSON","Текстовый формат хранения/передачи структурированных данных."],
  ["ListView","Виджет, отображающий упорядоченный список строк/элементов."],
  ["Manifest permission","Объявление разрешения, которое приложение может запросить у системы."],
  ["onCreate()","Callback первоначального создания Activity, Service или другого Android-компонента."],
  ["RecyclerView","Гибкий виджет списка с переиспользованием элементов и LayoutManager."],
  ["SQLiteOpenHelper","Класс-помощник для создания, открытия и обновления локальной SQLite-базы."],
  ["Service","Компонент приложения без собственного экрана для фоновой/длительной работы."],
  ["Toast","Короткое всплывающее сообщение."],
  ["URI","Строковый адрес ресурса; у ContentProvider обычно начинается с content://."],
  ["View","Отдельный элемент интерфейса: Button, TextView, EditText и т.д."],
  ["ViewGroup","Контейнер, который размещает дочерние View."]
];