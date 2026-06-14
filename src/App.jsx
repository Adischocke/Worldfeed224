import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const posts = [
  {
    id: 1,
    type: "FINANZEN",
    emoji: "📉",
    title: "Warum fällt Bitcoin plötzlich?",
    subtitle: "Krypto ist nicht nur Technik, sondern auch Psychologie.",
    readTime: "3 Min.",
    level: "Einfach",
    color: "orange",
    short:
      "Bitcoin fällt oft, wenn Anleger Angst vor Risiko bekommen. Dann verkaufen viele gleichzeitig – und der Kurs rutscht schnell ab.",
    points: [
      "Bitcoin reagiert stark auf Zinsen, Regulierung und Marktstimmung.",
      "Große Investoren können mit Verkäufen starke Bewegungen auslösen.",
      "Viele Kleinanleger reagieren emotional und verstärken den Abwärtstrend."
    ],
    why:
      "Wer Bitcoin versteht, versteht auch viel über Risiko, Märkte, Emotionen und globale Wirtschaft.",
    more:
      "Bitcoin wird oft als digitales Gold bezeichnet, verhält sich aber kurzfristig eher wie eine riskante Technologieanlage. Wenn Unsicherheit steigt, verkaufen Anleger zuerst das, was stark schwankt. Dazu zählen Kryptowährungen. Auch Nachrichten über Zinspolitik, neue Gesetze, Börsenaufsicht oder Sicherheitsprobleme bei Krypto-Plattformen können den Kurs bewegen. Wichtig ist: Ein Kursrutsch bedeutet nicht automatisch, dass Bitcoin langfristig wertlos wird. Es zeigt nur, dass der Markt sehr emotional und spekulativ ist.",
    takeaway: "Bitcoin fällt oft nicht wegen einer einzigen Nachricht, sondern wegen Angst, Liquidität und Marktpsychologie."
  },
  {
    id: 2,
    type: "WELTGESCHEHEN",
    emoji: "🌍",
    title: "Warum sind Kriege so schwer zu lösen?",
    subtitle: "Konflikte bestehen selten aus nur einem Problem.",
    readTime: "4 Min.",
    level: "Mittel",
    color: "blue",
    short:
      "Kriege entstehen meistens durch eine Mischung aus Geschichte, Macht, Ressourcen, Angst, Religion, Grenzen und internationalen Interessen.",
    points: [
      "Viele Konflikte haben historische Ursachen, die Jahrzehnte zurückreichen.",
      "Externe Staaten verfolgen oft eigene Interessen.",
      "Frieden braucht Vertrauen – und genau das fehlt meistens."
    ],
    why:
      "Du erkennst, warum einfache Aussagen wie „Die sollen einfach Frieden machen“ oft zu kurz greifen.",
    more:
      "Ein Krieg ist meistens nicht nur ein militärisches Problem. Dahinter stehen politische Ziele, wirtschaftliche Interessen, historische Traumata, Gebietsfragen und Sicherheitsängste. Selbst wenn beide Seiten erschöpft sind, ist Frieden schwierig, weil jede Seite Angst hat, nachzugeben und dadurch schwächer zu wirken. Dazu kommen internationale Akteure, die Waffen liefern, vermitteln oder eigene Machtinteressen verfolgen. Deshalb dauern manche Konflikte viel länger, als Außenstehende erwarten.",
    takeaway: "Kriege enden nicht nur durch Waffenstillstand, sondern durch Vertrauen, Machtbalance und politische Lösungen."
  },
  {
    id: 3,
    type: "PHYSIK",
    emoji: "🐱",
    title: "Schrödingers Katze einfach erklärt",
    subtitle: "Das berühmteste Gedankenexperiment der Quantenphysik.",
    readTime: "3 Min.",
    level: "Einfach",
    color: "purple",
    short:
      "Eine Katze ist in einer Box gleichzeitig lebendig und tot – bis jemand nachschaut. Das klingt verrückt, zeigt aber ein echtes Problem der Quantenphysik.",
    points: [
      "In der Quantenwelt können Teilchen mehrere Zustände gleichzeitig haben.",
      "Erst durch Messung entsteht ein eindeutiges Ergebnis.",
      "Schrödinger wollte zeigen, wie absurd das bei großen Objekten wirkt."
    ],
    why:
      "Das Experiment zeigt, warum Quantenphysik so schwer mit unserem Alltagsdenken vereinbar ist.",
    more:
      "Schrödinger wollte nicht wirklich eine Katze quälen. Er wollte zeigen, dass die Regeln der Quantenphysik seltsam werden, wenn man sie auf normale Alltagsobjekte überträgt. In der Quantenmechanik kann ein Teilchen in mehreren möglichen Zuständen gleichzeitig existieren. Erst wenn man misst, sieht man ein konkretes Ergebnis. Die Katze steht symbolisch für die Frage: Wann wird aus Möglichkeit Realität?",
    takeaway: "Schrödingers Katze zeigt, dass die Quantenwelt nicht so funktioniert wie unsere Alltagserfahrung."
  },
  {
    id: 4,
    type: "PSYCHOLOGIE",
    emoji: "🧠",
    title: "Warum scrollen wir endlos weiter?",
    subtitle: "Unser Gehirn liebt unvorhersehbare Belohnungen.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "green",
    short:
      "Jeder Swipe könnte etwas Lustiges, Spannendes oder Schockierendes bringen. Genau diese Unsicherheit macht Social Media so stark.",
    points: [
      "Nicht jedes Video ist gut – aber das nächste könnte perfekt sein.",
      "Kurze Inhalte brauchen kaum Anstrengung.",
      "Likes, News und Unterhaltung geben schnelle Reize."
    ],
    why:
      "Wenn du das verstehst, verstehst du auch, warum TikTok, Instagram und Shorts so mächtig sind.",
    more:
      "Social Media funktioniert ähnlich wie ein Glücksspielautomat. Man weiß nie genau, was als Nächstes kommt. Vielleicht ist es langweilig, vielleicht extrem spannend. Diese unvorhersehbare Belohnung hält das Gehirn aktiv. Dazu kommt: Der nächste Inhalt ist nur einen Swipe entfernt. Es gibt kaum Reibung. Genau deshalb kann aus fünf Minuten plötzlich eine Stunde werden.",
    takeaway: "Endloses Scrollen funktioniert, weil dein Gehirn immer auf den nächsten kleinen Belohnungsmoment wartet."
  },
  {
    id: 5,
    type: "GESCHICHTE",
    emoji: "⚔️",
    title: "Warum war Napoleon so erfolgreich?",
    subtitle: "Er gewann durch Tempo, Organisation und Kontrolle.",
    readTime: "4 Min.",
    level: "Mittel",
    color: "red",
    short:
      "Napoleon war nicht nur ein guter Feldherr. Er bewegte Armeen schneller, dachte strategischer und nutzte Propaganda besser als viele Gegner.",
    points: [
      "Er setzte Geschwindigkeit als Waffe ein.",
      "Seine Armeen konnten flexibel getrennt marschieren und gemeinsam kämpfen.",
      "Er verstand, dass Macht auch von Symbolen und Geschichten lebt."
    ],
    why:
      "Napoleon zeigt, wie Strategie, Organisation und Persönlichkeit eine ganze Epoche verändern können.",
    more:
      "Napoleon revolutionierte die Kriegsführung, weil er nicht einfach nur größere Armeen hatte. Er nutzte Geschwindigkeit, klare Befehle und flexible Truppenverbände. Seine Gegner waren oft langsamer und schwerfälliger. Gleichzeitig inszenierte er sich als Held der Nation. Dadurch gewann er nicht nur Schlachten, sondern auch politische Macht. Sein Aufstieg zeigt, wie militärische Stärke, Verwaltung und öffentliche Wahrnehmung zusammenwirken.",
    takeaway: "Napoleon war gefährlich, weil er Krieg, Politik und Selbstdarstellung miteinander verband."
  },
  {
    id: 6,
    type: "KI",
    emoji: "🤖",
    title: "Was bedeutet Agentic AI?",
    subtitle: "KI, die nicht nur antwortet, sondern handelt.",
    readTime: "4 Min.",
    level: "Mittel",
    color: "dark",
    short:
      "Agentic AI beschreibt KI-Systeme, die Ziele verstehen, Aufgaben planen und einzelne Schritte selbstständig ausführen können.",
    points: [
      "Normale Chatbots antworten vor allem auf Fragen.",
      "Agentische KI kann Aufgaben in Schritte zerlegen.",
      "Sie kann Tools nutzen, recherchieren, prüfen und Ergebnisse verbessern."
    ],
    why:
      "Das könnte verändern, wie Menschen arbeiten, lernen, planen und Unternehmen führen.",
    more:
      "Stell dir vor, du sagst einer KI nicht mehr: „Schreib mir eine E-Mail“, sondern: „Organisiere meine Bewerbung für diese Stelle.“ Die KI könnte dann Informationen sammeln, einen Lebenslauf prüfen, ein Anschreiben erstellen, Termine planen und Rückfragen stellen. Genau das meint Agentic AI. Sie soll nicht nur Text erzeugen, sondern Aufgaben aktiv bearbeiten. Das macht sie mächtig, aber auch riskant, weil Fehler größere Folgen haben können.",
    takeaway: "Agentic AI ist der Schritt von antwortender KI zu handelnder KI."
  },
  {
    id: 7,
    type: "BUSINESS",
    emoji: "💼",
    title: "Warum scheitern Start-ups trotz guter Idee?",
    subtitle: "Eine Idee ist noch kein echtes Problem.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "yellow",
    short:
      "Viele Gründer bauen zu früh ein Produkt, bevor sie wissen, ob Menschen es wirklich brauchen, nutzen und dafür zahlen würden.",
    points: [
      "Ein „cooles Produkt“ ist nicht automatisch ein Geschäft.",
      "Nutzer sagen oft Ja, benutzen es später aber nicht.",
      "Das größte Risiko ist meistens Nachfrage, nicht Technik."
    ],
    why:
      "Wenn du gründen willst, musst du zuerst das Problem beweisen, nicht die App perfektionieren.",
    more:
      "Viele Start-ups scheitern nicht, weil die Gründer dumm sind. Sie scheitern, weil sie etwas bauen, das nicht dringend genug ist. Menschen ändern ihr Verhalten nur, wenn der Nutzen klar ist. Deshalb sind Interviews, Prototypen und echte Tests so wichtig. Eine einfache Testversion kann mehr beweisen als ein perfektes Produkt ohne Nutzer.",
    takeaway: "Baue nicht zuerst die perfekte App. Beweise zuerst, dass Menschen das Problem wirklich haben."
  },
  {
    id: 8,
    type: "WISSENSCHAFT",
    emoji: "🧬",
    title: "Warum ist Krebs so schwer zu besiegen?",
    subtitle: "Krebs ist nicht eine Krankheit, sondern viele.",
    readTime: "5 Min.",
    level: "Mittel",
    color: "pink",
    short:
      "Krebs entsteht, wenn Zellen außer Kontrolle geraten. Das Schwierige: Krebszellen sind körpereigene Zellen und können sehr unterschiedlich sein.",
    points: [
      "Es gibt viele verschiedene Krebsarten.",
      "Krebszellen können sich verändern und anpassen.",
      "Therapien müssen Krebs treffen, ohne gesunde Zellen zu stark zu schädigen."
    ],
    why:
      "Du verstehst, warum medizinischer Fortschritt oft langsam wirkt, aber trotzdem enorm wichtig ist.",
    more:
      "Krebs ist besonders schwer zu behandeln, weil er aus unseren eigenen Zellen entsteht. Das Immunsystem erkennt Krebs deshalb nicht immer sofort als Feind. Außerdem können Tumore innerhalb eines Körpers sehr unterschiedlich sein. Manche Zellen reagieren auf Medikamente, andere überleben und wachsen weiter. Moderne Forschung arbeitet deshalb an Immuntherapien, personalisierten Behandlungen und gezielteren Medikamenten.",
    takeaway: "Krebs ist schwer zu besiegen, weil er sich anpassen kann und aus körpereigenen Zellen entsteht."
  },
  {
    id: 9,
    type: "GEOGRAFIE",
    emoji: "🗺️",
    title: "Warum sind manche Länder reich und andere arm?",
    subtitle: "Geografie, Geschichte und Institutionen wirken zusammen.",
    readTime: "5 Min.",
    level: "Mittel",
    color: "teal",
    short:
      "Reichtum entsteht nicht nur durch Rohstoffe. Entscheidend sind oft Bildung, stabile Regeln, Infrastruktur, Handel und funktionierende Institutionen.",
    points: [
      "Lage, Klima und Zugang zu Handelswegen spielen eine Rolle.",
      "Kolonialgeschichte beeinflusst viele Länder bis heute.",
      "Stabile Institutionen fördern Investitionen und Wachstum."
    ],
    why:
      "Du verstehst besser, warum wirtschaftliche Entwicklung weltweit so ungleich verteilt ist.",
    more:
      "Ein Land wird nicht automatisch reich, nur weil es viele Rohstoffe hat. Manche rohstoffreiche Länder bleiben arm, weil Korruption, Konflikte oder schlechte Institutionen Wachstum verhindern. Andere Länder haben wenige Rohstoffe, aber starke Bildungssysteme, stabile Regeln und gute Infrastruktur. Wirtschaftlicher Erfolg entsteht oft aus vielen Faktoren gleichzeitig: Geschichte, Politik, Handel, Bildung und Vertrauen in staatliche Strukturen.",
    takeaway: "Wohlstand entsteht selten durch einen einzigen Grund, sondern durch das Zusammenspiel vieler Faktoren."
  },
  {
    id: 10,
    type: "POLITIK",
    emoji: "🏛️",
    title: "Warum ist Demokratie so kompliziert?",
    subtitle: "Weil sie Macht begrenzen soll.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "blue",
    short:
      "Demokratie wirkt manchmal langsam und chaotisch, weil viele Interessen berücksichtigt werden müssen. Genau das ist aber auch ihr Schutzmechanismus.",
    points: [
      "Macht wird auf mehrere Institutionen verteilt.",
      "Kompromisse brauchen Zeit.",
      "Freie Medien und Opposition kontrollieren die Regierung."
    ],
    why:
      "Du verstehst, warum langsame Entscheidungen nicht automatisch ein Fehler des Systems sind.",
    more:
      "In einer Demokratie soll nicht eine Person alles entscheiden können. Deshalb gibt es Parlamente, Gerichte, Medien, Opposition und Wahlen. Das macht Entscheidungen langsamer, verhindert aber Machtmissbrauch. Autokratien wirken oft schneller, aber sie haben weniger Kontrolle. Demokratie ist also nicht einfach nur Mehrheitsherrschaft, sondern ein System zur Begrenzung von Macht.",
    takeaway: "Demokratie ist langsam, weil sie Macht kontrolliert – nicht, weil sie grundsätzlich schwach ist."
  },
  {
    id: 11,
    type: "TECHNIK",
    emoji: "🔋",
    title: "Warum sind Batterien der Schlüssel zur Zukunft?",
    subtitle: "Ohne Speicher keine echte Energiewende.",
    readTime: "4 Min.",
    level: "Mittel",
    color: "green",
    short:
      "Solar- und Windenergie liefern nicht immer dann Strom, wenn wir ihn brauchen. Batterien helfen, Energie zeitlich zu verschieben.",
    points: [
      "Batterien speichern überschüssigen Strom.",
      "Sie machen Elektroautos alltagstauglicher.",
      "Bessere Batterien könnten ganze Stromnetze stabilisieren."
    ],
    why:
      "Batterietechnik beeinflusst Klima, Mobilität, Strompreise und industrielle Macht.",
    more:
      "Die Energiewende hängt nicht nur davon ab, wie viel erneuerbare Energie erzeugt wird. Entscheidend ist auch, ob diese Energie gespeichert werden kann. Wenn die Sonne scheint oder viel Wind weht, entsteht manchmal mehr Strom als gerade gebraucht wird. Batterien können diesen Strom speichern und später abgeben. Deshalb investieren Staaten und Unternehmen massiv in neue Batterietechnologien.",
    takeaway: "Batterien sind wichtig, weil sie erneuerbare Energie verlässlich machen."
  },
  {
    id: 12,
    type: "PSYCHOLOGIE",
    emoji: "😴",
    title: "Warum ist Schlaf so wichtig?",
    subtitle: "Schlaf ist keine Pause, sondern Wartung.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "purple",
    short:
      "Im Schlaf verarbeitet dein Gehirn Informationen, reguliert Emotionen und hilft dem Körper, sich zu erholen.",
    points: [
      "Schlaf stärkt Gedächtnis und Konzentration.",
      "Zu wenig Schlaf macht emotionaler und ungeduldiger.",
      "Der Körper repariert und reguliert viele Prozesse nachts."
    ],
    why:
      "Schlaf beeinflusst fast alles: Lernen, Stimmung, Hunger, Leistung und Gesundheit.",
    more:
      "Viele sehen Schlaf als verlorene Zeit. Eigentlich ist Schlaf eine aktive Regenerationsphase. Das Gehirn sortiert Informationen, festigt Erinnerungen und verarbeitet Emotionen. Gleichzeitig reguliert der Körper Hormone, Immunsystem und Energiehaushalt. Dauerhaft schlechter Schlaf kann Konzentration, Stimmung und körperliche Gesundheit deutlich verschlechtern.",
    takeaway: "Schlaf ist kein Luxus, sondern eine Grundfunktion für Gehirn und Körper."
  },
  {
    id: 13,
    type: "WIRTSCHAFT",
    emoji: "💸",
    title: "Warum gibt es Inflation?",
    subtitle: "Wenn Geld an Kaufkraft verliert.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "orange",
    short:
      "Inflation bedeutet, dass Preise im Durchschnitt steigen. Dein Geld kauft dann weniger als vorher.",
    points: [
      "Nachfrage kann schneller steigen als das Angebot.",
      "Energie, Löhne und Lieferketten beeinflussen Preise.",
      "Zentralbanken versuchen Inflation mit Zinspolitik zu steuern."
    ],
    why:
      "Inflation betrifft Miete, Essen, Gehalt, Sparen und Investieren.",
    more:
      "Inflation entsteht, wenn viele Preise gleichzeitig steigen. Das kann passieren, wenn Waren knapp sind, Energie teurer wird oder Menschen und Unternehmen mehr Geld ausgeben. Zentralbanken reagieren oft mit höheren Zinsen. Dadurch wird Kreditaufnahme teurer, Konsum und Investitionen bremsen ab und der Preisdruck soll sinken. Gleichzeitig können zu hohe Zinsen die Wirtschaft schwächen.",
    takeaway: "Inflation ist der Verlust von Kaufkraft – und sie beeinflusst fast jede finanzielle Entscheidung."
  },
  {
    id: 14,
    type: "NATUR",
    emoji: "🌋",
    title: "Warum sind Vulkane gefährlich und nützlich?",
    subtitle: "Zerstörung und neues Leben liegen nah beieinander.",
    readTime: "3 Min.",
    level: "Einfach",
    color: "red",
    short:
      "Vulkane können Städte zerstören, aber sie schaffen auch fruchtbare Böden, neue Inseln und wichtige Einblicke ins Erdinnere.",
    points: [
      "Lava und Asche können extrem zerstörerisch sein.",
      "Vulkanische Böden sind oft sehr fruchtbar.",
      "Vulkane zeigen, dass die Erde innerlich aktiv ist."
    ],
    why:
      "Du verstehst, warum Menschen trotz Gefahr oft in Vulkangebieten leben.",
    more:
      "Vulkane entstehen, wenn Magma aus dem Erdinneren an die Oberfläche gelangt. Ausbrüche können tödlich sein, besonders durch pyroklastische Ströme, Aschewolken und Lava. Gleichzeitig entstehen durch Vulkane fruchtbare Böden, neue Landschaften und geothermische Energiequellen. Deshalb leben viele Menschen in vulkanischen Regionen, obwohl die Gefahr real ist.",
    takeaway: "Vulkane zerstören, aber sie erschaffen auch neue Lebensräume und fruchtbare Böden."
  },
  {
    id: 15,
    type: "KULTUR",
    emoji: "🎭",
    title: "Warum erzählen Menschen Geschichten?",
    subtitle: "Geschichten sind das Betriebssystem der Kultur.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "pink",
    short:
      "Menschen nutzen Geschichten, um Wissen, Werte, Warnungen und Identität weiterzugeben.",
    points: [
      "Geschichten machen Informationen leichter merkbar.",
      "Sie verbinden Menschen emotional.",
      "Religion, Politik und Marken funktionieren oft über Erzählungen."
    ],
    why:
      "Wer Geschichten versteht, versteht Werbung, Kultur, Politik und soziale Bewegungen besser.",
    more:
      "Schon bevor Menschen schreiben konnten, gaben sie Wissen über Geschichten weiter. Eine gute Geschichte bleibt besser im Kopf als eine trockene Liste von Fakten. Deshalb nutzen auch Unternehmen, Politiker und Influencer Geschichten. Sie verkaufen nicht nur Produkte oder Ideen, sondern Bedeutungen: Erfolg, Sicherheit, Freiheit, Zugehörigkeit.",
    takeaway: "Geschichten sind mächtig, weil sie Fakten mit Emotionen verbinden."
  },
  {
    id: 16,
    type: "SPORT",
    emoji: "⚽",
    title: "Warum ist Fußball so global?",
    subtitle: "Ein einfaches Spiel mit riesiger emotionaler Kraft.",
    readTime: "3 Min.",
    level: "Einfach",
    color: "green",
    short:
      "Fußball braucht wenig Ausrüstung, ist leicht verständlich und erzeugt starke Gruppengefühle.",
    points: [
      "Ein Ball reicht oft aus.",
      "Die Regeln sind weltweit relativ einfach.",
      "Vereine und Nationalteams schaffen Identität."
    ],
    why:
      "Fußball zeigt, wie Sport Kultur, Wirtschaft und Politik verbinden kann.",
    more:
      "Fußball ist so erfolgreich, weil die Einstiegshürde niedrig ist. Man braucht keinen teuren Platz und keine komplizierte Ausrüstung. Gleichzeitig erzeugt Fußball starke Emotionen: Zugehörigkeit, Rivalität, Stolz und Drama. Deshalb ist Fußball nicht nur Sport, sondern auch ein globales Medien- und Wirtschaftsphänomen.",
    takeaway: "Fußball ist global, weil er einfach zu spielen, leicht zu verstehen und emotional extrem stark ist."
  },
  {
    id: 17,
    type: "MEDIEN",
    emoji: "📱",
    title: "Warum verbreiten sich Fake News so schnell?",
    subtitle: "Emotion schlägt oft Genauigkeit.",
    readTime: "4 Min.",
    level: "Mittel",
    color: "dark",
    short:
      "Falsche Informationen verbreiten sich oft schnell, weil sie überraschend, wütend machend oder emotional stark sind.",
    points: [
      "Menschen teilen eher Inhalte, die starke Gefühle auslösen.",
      "Algorithmen belohnen Aufmerksamkeit.",
      "Viele prüfen Quellen erst nach dem Teilen – oder gar nicht."
    ],
    why:
      "Du verstehst, warum Quellen und Medienkompetenz immer wichtiger werden.",
    more:
      "Fake News funktionieren nicht nur, weil Menschen unwissend sind. Sie funktionieren, weil sie psychologisch gut gebaut sind. Sie lösen Angst, Wut oder Bestätigung aus. Wenn eine Aussage perfekt zu unserer Meinung passt, prüfen wir sie weniger kritisch. Plattformen verstärken Inhalte, die viele Reaktionen erzeugen. Dadurch können falsche Behauptungen schneller reisen als nüchterne Korrekturen.",
    takeaway: "Fake News gewinnen oft nicht durch Wahrheit, sondern durch Emotion und Geschwindigkeit."
  },
  {
    id: 18,
    type: "PHILOSOPHIE",
    emoji: "🤔",
    title: "Was bedeutet eigentlich Freiheit?",
    subtitle: "Freiheit ist mehr als tun, was man will.",
    readTime: "4 Min.",
    level: "Mittel",
    color: "purple",
    short:
      "Freiheit kann bedeuten, keine äußeren Zwänge zu haben. Sie kann aber auch bedeuten, echte Möglichkeiten zu besitzen.",
    points: [
      "Negative Freiheit: Niemand hindert dich.",
      "Positive Freiheit: Du hast echte Chancen und Fähigkeiten.",
      "Gesellschaften streiten oft darüber, welche Freiheit wichtiger ist."
    ],
    why:
      "Viele politische Debatten drehen sich eigentlich um unterschiedliche Freiheitsbegriffe.",
    more:
      "Wenn jemand sagt „Ich will Freiheit“, klingt das eindeutig. Aber Freiheit kann vieles heißen. Negative Freiheit bedeutet: Der Staat oder andere Menschen greifen nicht ein. Positive Freiheit bedeutet: Du hast Bildung, Geld, Gesundheit und Chancen, um wirklich etwas aus deinem Leben zu machen. Viele Konflikte entstehen, weil Menschen verschiedene Vorstellungen von Freiheit haben.",
    takeaway: "Freiheit ist nicht nur Abwesenheit von Regeln, sondern auch die Frage, ob echte Möglichkeiten existieren."
  },
  {
    id: 19,
    type: "WISSENSCHAFT",
    emoji: "🚀",
    title: "Warum wollen Menschen zum Mars?",
    subtitle: "Forschung, Prestige und Zukunftsvision.",
    readTime: "4 Min.",
    level: "Einfach",
    color: "blue",
    short:
      "Der Mars ist spannend, weil er der Erde ähnlicher ist als viele andere Planeten und Hinweise auf früheres Leben liefern könnte.",
    points: [
      "Forscher suchen Spuren von Wasser und möglichem früheren Leben.",
      "Marsmissionen treiben Technikentwicklung voran.",
      "Für Raumfahrtstaaten ist der Mars auch ein Prestigeziel."
    ],
    why:
      "Marsforschung zeigt, wie Wissenschaft, Politik und Zukunftsträume zusammenkommen.",
    more:
      "Der Mars fasziniert Menschen, weil er vergleichsweise nah ist und früher möglicherweise flüssiges Wasser hatte. Wenn es dort einmal einfache Lebensformen gab, wäre das eine der größten Entdeckungen der Menschheit. Gleichzeitig ist eine bemannte Marsmission extrem schwierig: Strahlung, Entfernung, Versorgung und psychische Belastung sind große Herausforderungen.",
    takeaway: "Der Mars ist spannend, weil er Fragen über Leben, Technik und die Zukunft der Menschheit verbindet."
  },
  {
    id: 20,
    type: "ALLTAG",
    emoji: "☕",
    title: "Warum macht Kaffee wach?",
    subtitle: "Koffein blockiert Müdigkeitssignale.",
    readTime: "3 Min.",
    level: "Einfach",
    color: "brown",
    short:
      "Koffein blockiert im Gehirn bestimmte Rezeptoren, die normalerweise Müdigkeit signalisieren.",
    points: [
      "Adenosin macht dich im Laufe des Tages müde.",
      "Koffein blockiert Adenosin-Rezeptoren.",
      "Zu spät getrunkener Kaffee kann Schlaf verschlechtern."
    ],
    why:
      "Du verstehst besser, warum Kaffee hilft – und warum er manchmal deinen Schlaf zerstört.",
    more:
      "Im Laufe des Tages sammelt sich Adenosin im Gehirn an. Dieses Signal macht dich müde. Koffein ähnelt Adenosin chemisch genug, um an bestimmte Rezeptoren zu binden, aktiviert sie aber nicht richtig. Dadurch fühlt sich Müdigkeit vorübergehend schwächer an. Das Problem: Koffein bleibt mehrere Stunden im Körper. Wer spät Kaffee trinkt, kann abends schlechter einschlafen.",
    takeaway: "Kaffee gibt dir nicht direkt Energie – er überdeckt für eine Zeit das Müdigkeitssignal."
  }
];

const categories = ["ALLE", ...Array.from(new Set(posts.map((p) => p.type)))];

export default function App() {
  const [index, setIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("ALLE");
  const [query, setQuery] = useState("");
  const [openMore, setOpenMore] = useState(false);
  const [saved, setSaved] = useState(() => {
    const data = localStorage.getItem("savedWorldFeed");
    return data ? JSON.parse(data) : [];
  });
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCategory =
        selectedCategory === "ALLE" || post.type === selectedCategory;

      const matchSearch =
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.type.toLowerCase().includes(query.toLowerCase()) ||
        post.short.toLowerCase().includes(query.toLowerCase());

      const matchSaved = !showSavedOnly || saved.includes(post.id);

      return matchCategory && matchSearch && matchSaved;
    });
  }, [selectedCategory, query, showSavedOnly, saved]);

  const post = filteredPosts[index] || filteredPosts[0];

  useEffect(() => {
    localStorage.setItem("savedWorldFeed", JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    setIndex(0);
    setOpenMore(false);
  }, [selectedCategory, query, showSavedOnly]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "ArrowDown") nextPost();
      if (e.key === "ArrowUp") prevPost();
      if (e.key === "Escape") setOpenMore(false);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const nextPost = () => {
    if (!filteredPosts.length) return;
    setOpenMore(false);
    setIndex((prev) => (prev + 1) % filteredPosts.length);
  };

  const prevPost = () => {
    if (!filteredPosts.length) return;
    setOpenMore(false);
    setIndex((prev) => (prev - 1 + filteredPosts.length) % filteredPosts.length);
  };

  const toggleSave = () => {
    if (!post) return;
    setSaved((old) =>
      old.includes(post.id)
        ? old.filter((id) => id !== post.id)
        : [...old, post.id]
    );
  };

  const sharePost = async () => {
    if (!post) return;

    const text = `${post.title}\n\n${post.short}\n\nTakeaway: ${post.takeaway}`;

    if (navigator.share) {
      await navigator.share({
        title: post.title,
        text
      });
    } else {
      await navigator.clipboard.writeText(text);
      alert("Beitrag wurde kopiert.");
    }
  };

  if (!post) {
    return (
      <div className="app">
        <div className="phone empty">
          <h1>Nichts gefunden</h1>
          <p>Ändere deine Suche oder Kategorie.</p>
          <button
            onClick={() => {
              setQuery("");
              setSelectedCategory("ALLE");
              setShowSavedOnly(false);
            }}
          >
            Zurücksetzen
          </button>
        </div>
      </div>
    );
  }

  const progress = ((index + 1) / filteredPosts.length) * 100;
  const isSaved = saved.includes(post.id);

  return (
    <div className="app">
      <div className={`phone ${post.color}`}>
        <div className="backgroundGlow" />

        <header className="topbar">
          <div>
            <div className="brand">WorldFeed</div>
            <div className="slogan">Interessantes entdecken. Ohne Müll.</div>
          </div>

          <button
            className={`miniButton ${showSavedOnly ? "activeMini" : ""}`}
            onClick={() => setShowSavedOnly(!showSavedOnly)}
          >
            🔖
          </button>
        </header>

        <div className="searchBox">
          <input
            placeholder="Suche nach KI, Geschichte, Bitcoin..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="categoryBar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? "cat activeCat" : "cat"}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <main className="content">
          <div className="metaRow">
            <span className="badge">{post.type}</span>
            <span className="pill">{post.readTime}</span>
            <span className="pill">{post.level}</span>
          </div>

          <div className="emoji">{post.emoji}</div>

          <h1>{post.title}</h1>
          <h2>{post.subtitle}</h2>

          <p className="short">{post.short}</p>

          <section className="points">
            {post.points.map((point, i) => (
              <div className="point" key={i}>
                <b>{i + 1}</b>
                <span>{point}</span>
              </div>
            ))}
          </section>

          <section className="whyBox">
            <strong>Warum wichtig?</strong>
            <p>{post.why}</p>
          </section>

          <button className="readMore" onClick={() => setOpenMore(true)}>
            Mehr dazu lesen
          </button>
        </main>

        <aside className="sideActions">
          <button onClick={toggleSave} className={isSaved ? "saved" : ""}>
            <span>{isSaved ? "✅" : "🔖"}</span>
            <small>{isSaved ? "Saved" : "Merken"}</small>
          </button>

          <button onClick={sharePost}>
            <span>↗️</span>
            <small>Teilen</small>
          </button>

          <button onClick={() => setOpenMore(true)}>
            <span>📖</span>
            <small>Mehr</small>
          </button>
        </aside>

        <div className="nav">
          <button onClick={prevPost}>↑</button>
          <button onClick={nextPost}>↓</button>
        </div>

        <footer className="bottomInfo">
          <div className="progressOuter">
            <div className="progressInner" style={{ width: `${progress}%` }} />
          </div>
          <span>
            {index + 1} / {filteredPosts.length}
          </span>
        </footer>

        {openMore && (
          <div className="overlay">
            <div className="sheet">
              <button className="close" onClick={() => setOpenMore(false)}>
                ×
              </button>

              <span className="sheetType">{post.type}</span>
              <h3>{post.title}</h3>
              <p className="sheetSubtitle">{post.subtitle}</p>

              <div className="deepText">
                <p>{post.more}</p>
              </div>

              <div className="takeaway">
                <strong>Merksatz</strong>
                <p>{post.takeaway}</p>
              </div>

              <div className="sourceBox">
                <strong>Quellen-Hinweis für echte Version</strong>
                <p>
                  In der echten App stehen hier Quellen, Datum, Autor,
                  Aktualität und ein Vertrauensscore. Bei News-Beiträgen darf
                  nichts ohne überprüfbare Quelle veröffentlicht werden.
                </p>
              </div>

              <button className="continueBtn" onClick={nextPost}>
                Nächster Swipe
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}