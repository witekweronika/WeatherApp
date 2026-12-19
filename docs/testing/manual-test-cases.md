# WeatherAPP - Manual Test Cases

**Data wykonania:** 19.12.2026  
**Rodzaj testowania:** Manualne (Manual Testing)  
**Konwencja:** Given–When–Then (GWT)  
**Środowisko:** Windows, Google Chrome, lokalny frontend React i backend Express  
**Liczba przypadków testowych:** 10  
**Wynik końcowy:** 10 PASS / 0 FAIL

## M01 - Wyszukiwanie istniejącego miasta

**Given:** Aplikacja WeatherAPP jest uruchomiona i dostępna w przeglądarce.

**When:** Użytkownik wpisuje „Kraków” w pole wyszukiwania i uruchamia wyszukiwanie.

**Then:** Aplikacja wyświetla pogodę dla Krakowa, w tym temperaturę i opis warunków atmosferycznych.

**Wynik:** PASS

## M02 - Panorama Buenos Aires w jasnym motywie

**Given:** Aplikacja działa w trybie Light Mode.

**When:** Użytkownik wyszukuje „Buenos Aires”.

**Then:** Aplikacja wyświetla panoramę Buenos Aires w jasnym wariancie, zamiast domyślnej grafiki chmur.

**Wynik:** PASS

## M03 - Panorama São Paulo w ciemnym motywie

**Given:** Administrator jest zalogowany i włączył Dark Mode.

**When:** Użytkownik wyszukuje „São Paulo”.

**Then:** Aplikacja wyświetla panoramę São Paulo w ciemnym wariancie.

**Wynik końcowy:** PASS

**Uwagi:** Początkowo test był zablokowany z powodu braku włączonego Dark Mode. Po uzyskaniu dostępu do funkcji i prawidłowym przełączeniu motywu test wykonano ponownie z wynikiem PASS.

## M04 - Wyszukiwanie nieistniejącego miasta

**Given:** Aplikacja jest uruchomiona.

**When:** Użytkownik wpisuje „XyzNieistniejace123” i uruchamia wyszukiwanie.

**Then:** Aplikacja informuje o braku miasta lub błędzie pobierania danych, nie wyświetla fałszywej pogody i nie zawiesza się.

**Wynik:** PASS

## M05 - Wyszukiwanie miasta z polskimi znakami

**Given:** Użytkownik ma dostęp do wyszukiwarki miast.

**When:** Użytkownik wyszukuje „Łódź”.

**Then:** Aplikacja poprawnie pobiera i wyświetla dane pogodowe dla Łodzi.

**Wynik:** PASS

## M06 - Przełączanie motywu aplikacji

**Given:** Administrator jest zalogowany i ma dostęp do przełącznika motywu.

**When:** Administrator przełącza Light Mode na Dark Mode, a następnie ponownie na Light Mode.

**Then:** Panorama zmienia się zgodnie z wybranym trybem i po powrocie do Light Mode ponownie wyświetla się wersja jasna.

**Wynik:** PASS

## M07 - Rejestracja nowego użytkownika

**Given:** Aplikacja działa, a użytkownik nie jest zalogowany.

**When:** Użytkownik otwiera formularz rejestracji, wprowadza poprawne dane i zatwierdza formularz.

**Then:** Nowe konto zostaje utworzone, a aplikacja potwierdza rejestrację lub umożliwia zalogowanie.

**Wynik:** PASS

## M08 - Logowanie z poprawnymi danymi

**Given:** Konto użytkownika istnieje, a użytkownik jest wylogowany.

**When:** Użytkownik wprowadza poprawne dane logowania i zatwierdza formularz.

**Then:** Użytkownik zostaje uwierzytelniony i uzyskuje dostęp do swojego panelu.

**Wynik:** PASS

## M09 - Logowanie z nieprawidłowym hasłem

**Given:** Konto użytkownika istnieje, a użytkownik jest wylogowany.

**When:** Użytkownik wprowadza poprawny identyfikator konta i nieprawidłowe hasło.

**Then:** Logowanie zostaje odrzucone, aplikacja wyświetla komunikat o błędzie i nie udostępnia chronionego panelu.

**Wynik:** PASS

## M10 - Wylogowanie i ochrona panelu użytkownika

**Given:** Użytkownik jest zalogowany i znajduje się w swoim panelu.

**When:** Użytkownik wylogowuje się, następnie używa przycisku „Wstecz” w przeglądarce i odświeża stronę.

**Then:** Sesja pozostaje zakończona. Chroniony panel i dane użytkownika nie są dostępne bez ponownego logowania.

**Wynik:** PASS

---

## Podsumowanie testowania manualnego

| ID | Obszar | Wynik |
|---|---|---|
| M01 | Wyszukiwanie miasta | PASS |
| M02 | Panorama w Light Mode | PASS |
| M03 | Panorama w Dark Mode | PASS |
| M04 | Obsługa nieistniejącego miasta | PASS |
| M05 | Obsługa polskich znaków | PASS |
| M06 | Przełączanie motywu | PASS |
| M07 | Rejestracja użytkownika | PASS |
| M08 | Poprawne logowanie | PASS |
| M09 | Nieprawidłowe hasło | PASS |
| M10 | Wylogowanie i ochrona panelu | PASS |

**Podsumowanie:** Wszystkie 10 manualnych przypadków testowych zakończyły się pozytywnie. W końcowym przebiegu nie stwierdzono nieprawidłowości w obszarach objętych testami.