(() => {
    const translations = {
    "ru": {
        "section": "Новости",
        "headline": "Личный кабинет Кулгу открыт",
        "intro": "Теперь владельцы гаражей могут передавать показания электросчётчика с телефона или компьютера и смотреть историю отправок.",
        "instructions": "Как отправить показания",
        "login": "Откройте личный кабинет, введите электронную почту и запросите одноразовый код. Введите код из письма. Если письмо не пришло, проверьте папку «Спам».",
        "bind": "При первом входе укажите своё имя, номер гаража и причала. Дождитесь, пока администратор подтвердит привязку.",
        "reading": "Выберите гараж и введите текущее показание счётчика в кВт·ч целиком. Например, если на счётчике 1234,5, введите 1234,5. Бухгалтер рассчитает расход по предыдущим показаниям.",
        "submit": "Проверьте гараж, причал и показание, затем подтвердите отправку. Запись появится в истории.",
        "correction": "Если ошиблись",
        "correctionDetails": "В истории нажмите «Запросить исправление» у последнего показания по нужному гаражу и причалу. Укажите верное значение и причину. После одобрения бухгалтер получит уведомление. Если счётчик заменили, сообщите об этом администратору перед подачей нового показания.",
        "open": "Открыть личный кабинет",
        "contact": "Связаться с товариществом",
            "readGuide": "Как пользоваться личным кабинетом"
    },
    "et": {
        "section": "Uudised",
        "headline": "Kulgu iseteenindus on avatud",
        "intro": "Garaažiomanikud saavad nüüd esitada elektriarvesti näite telefonist või arvutist ning vaadata esitatud näitude ajalugu.",
        "instructions": "Kuidas näitu esitada",
        "login": "Avage iseteenindus, sisestage oma e-posti aadress ja küsige ühekordne kood. Sisestage e-kirjaga saadud kood. Kui kiri ei jõua kohale, vaadake rämpsposti kausta.",
        "bind": "Esmakordsel sisselogimisel sisestage oma nimi ning garaaži ja kai number. Oodake, kuni administraator kinnitab garaaži sidumise teie kontoga.",
        "reading": "Valige garaaž ja sisestage arvesti praegune kogunäit kilovatt-tundides. Kui arvesti näitab näiteks 1234,5, sisestage 1234,5. Raamatupidaja arvutab tarbimise eelmiste näitude põhjal.",
        "submit": "Kontrollige garaaži, kai numbrit ja näitu ning kinnitage saatmine. Esitatud näit ilmub ajalukku.",
        "correction": "Kui sisestasite vale näidu",
        "correctionDetails": "Valige ajaloos vastava garaaži ja kai viimase näidu juures „Taotle parandust“. Sisestage õige näit ja paranduse põhjus. Pärast kinnitamist saab raamatupidaja teate. Kui arvesti on välja vahetatud, teavitage enne uue näidu esitamist administraatorit.",
        "open": "Ava iseteenindus",
        "contact": "Võta ühistuga ühendust",
            "readGuide": "Kuidas iseteenindust kasutada"
    },
    "en": {
        "section": "News",
        "headline": "The Kulgu resident portal is open",
        "intro": "Garage owners can now submit electricity meter readings from a phone or computer and view their submission history.",
        "instructions": "How to submit a reading",
        "login": "Open the resident portal, enter your email address and request a one-time code. Enter the code from the email. If it doesn't arrive, check your spam folder.",
        "bind": "On your first visit, enter your name, garage number and pier number. Wait for the administrator to approve the link to your account.",
        "reading": "Choose your garage and enter the full reading shown on the meter in kWh. For example, if the display shows 1234.5, enter 1234.5. The accountant will calculate usage from previous readings.",
        "submit": "Check the garage, pier and reading, then confirm the submission. The reading will appear in your history.",
        "correction": "If you entered the wrong reading",
        "correctionDetails": "In your history, request a correction for the latest reading for that garage and pier. Enter the correct value and the reason. The accountant will be notified after approval. If your meter has been replaced, contact the administrator before submitting a new reading.",
        "open": "Open the resident portal",
        "contact": "Contact the association",
            "readGuide": "How to use the resident portal"
    }
};

    function translateNews() {
        const labels = translations[document.documentElement.lang] || translations.ru;
        document.querySelectorAll('[data-news]').forEach(element => {
            element.textContent = labels[element.dataset.news];
        });
        if (document.querySelector('#cabinet-news')) {
            document.title = labels.section + ' | Kulgu Narva';
        }
    }

    translateNews();
    new MutationObserver(translateNews).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
    });
})();
