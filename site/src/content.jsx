// Every word on the home page, in English and Portuguese. The page, its <head> and its
// JSON-LD all read from here, so they never say different things.
export const SITE = "https://vitoramaral10.github.io/pocket-amp-tools/";
export const REPO = "https://github.com/vitoramaral10/pocket-amp-tools";
export const LATEST = REPO + "/releases/latest";
export const REPORT = REPO + "/issues/new/choose";
export const VERSION = "0.9.0";

const report = (label) => <a href={REPORT}>{label}</a>;

export const content = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    path: "",
    title: "Pocket AMP editor and firmware update: M-VAVE, Donner, PIXIE1, SK17 · Pocket AMP Tools",
    description:
      "Free, open source app for the Pocket AMP guitar pedal, whatever brand is on it: edit presets live, load NAM captures and IRs from TONE3000, and update the firmware on Mac, Linux, Windows or Android.",
    ogTitle: "Edit and update your Pocket AMP, whatever brand is on it",
    ogDescription:
      "Free, open source preset editor and firmware updater for the M-VAVE and Donner Pocket AMP, the Coolmusic PIXIE1 and the New Bee SK17. macOS, Linux, Windows and Android.",
    ogAlt: "Pocket AMP Tools: the preset editor window next to the app icon",
    skip: "Skip to content",
    nav: [
      ["tone3000.html", "TONE3000"],
      ["ir-nam.html", "IRs and NAM"],
      ["sync.html", "Sync"],
      ["firmware-update.html", "Firmware guide"],
    ],
    other: { href: "pt-br/", label: "Português", lang: "pt-BR" },
    download: "Download",
    h1: "Edit and update your Pocket AMP, whatever brand is on it",
    lead: (
      <>
        A free, open source app that edits the pedal's 80 presets live, brings <a href="tone3000.html">TONE3000</a>'s amp
        captures and IRs into the pedal, keeps your phone and computer in sync, and installs the official firmware (now
        V1.05) over a plain USB cable, without drivers.
      </>
    ),
    cta: "Download for free",
    source: "Source on GitHub",
    systemsLabel: "Systems",
    systems: ["Windows 10 and 11", "macOS 11+", "Linux x64 (AppImage)", "Android 8+ (APK)"],
    shotAlt:
      "Pocket AMP Tools window: the preset editor with the 80 presets, the signal chain, and the open block's model and knobs, played live on the pedal",
    chainCaption:
      "A preset is six effect blocks in a chain, plus an EQ. Pocket AMP Tools edits every block live, and fills two of them with your own sound files.",
    chain: [
      ["FX", "Gate, boost, compressor, drive"],
      ["AMP", "Amp models, or your NAM captures in 20 slots", true],
      ["MOD", "Chorus, phaser, tremolo"],
      ["DLY", "Delay"],
      ["REV", "Reverb"],
      ["CAB", "Cabinets, or your IRs in 20 slots", true],
    ],
    namesTitle: "One pedal, four names",
    names: [
      ["M-VAVE Pocket AMP", "The pedal the app was built on."],
      ["Donner Pocket AMP", "Updated to V1.05 by an owner, presets kept."],
      ["Coolmusic PIXIE1", "Updated to V1.05 by an owner."],
      ["New Bee SK17", "Updated to V1.05 by an owner."],
    ],
    otherName: (
      <>
        Another name on yours? If it keeps its presets like a Pocket AMP, the app edits them, backs them up and loads
        files into it. Firmware updates stay off until an owner {report("reports that model")}, because the wrong
        firmware would brick a different pedal.
      </>
    ),
    affiliation:
      "Pocket AMP Tools is a community tool, not affiliated with M-VAVE, Donner, Coolmusic or New Bee. It installs the official firmware file published by M-VAVE and does not ship the firmware itself.",
    featuresTitle: "What it does",
    features: [
      ["Preset editor, heard live", <>Volume, signal chain, every block's model and knobs, and the EQ. Each change plays on the pedal as you make it, and nothing is stored until you write it.</>, true],
      ["Firmware update with a safety net", <>The official file from M-VAVE, checked before it is sent, with your presets backed up first and restored after. The app tells you when your pedal is already up to date.</>, true],
      ["Your own IRs and amp captures", <>Send impulse responses to the 20 CAB slots and A2 <code>.nam</code> captures to the 20 AMP slots. A WAV in any shape is converted for the pedal. <a href="ir-nam.html">IR and NAM guide</a></>],
      ["TONE3000 inside the app", <>Search TONE3000, browse what is trending, your favorites and downloads, and get a capture or an IR with one click. <a href="tone3000.html">TONE3000 guide</a></>],
      ["Names, ratings and filters", <>Give each preset a name, a description, labels and stars, then filter the list. Keyboard shortcuts cover the whole editor.</>],
      ["Backups you can read", <>A backup is a plain JSON file with every knob by name, plus each preset's name, labels and rating. One is taken before each firmware update.</>],
      ["Phone and computer in step", <>Pair your devices once; while the app is open on both, the library, backups and preset notes follow each other on your network. No account, no server. <a href="sync.html">How sync works</a></>],
      ["On your phone, over Bluetooth", <>On Android and Linux the editor also works over Bluetooth. Firmware updates need the cable.</>],
      ["An assistant, if you want one", <>Describe a sound and an AI service you choose, with your own key, edits the preset for you. Off until you set it up.</>],
    ],
    phoneAlt: "Pocket AMP Tools on a phone: a preset with its name and rating, the signal chain and the knobs of the AMP block",
    t3kTitle: "TONE3000, inside the app",
    t3kIntro: (
      <>
        <a href="https://www.tone3000.com">TONE3000</a> is where guitarists share free NAM captures of amps and pedals,
        and IRs of cabinets. Pocket AMP Tools shows it in the Library: sign in once by approving a code on
        tone3000.com, then search for an amp, a pedal or a creator.
      </>
    ),
    t3kPoints: [
      <>Only what the pedal can play is listed: A2 captures for the AMP slots, IRs for the CAB slots.</>,
      <><strong>Get</strong> puts it in your library, checked like any file, ready to send to a slot.</>,
      <>Captures made with their cabinet (<em>amp-cab</em>) turn the pedal's CAB block off, so the sound does not go through two cabinets.</>,
      <>Each tone shows its creator and license, and opens on tone3000.com with one click.</>,
    ],
    t3kLink: ["tone3000.html", "Read the TONE3000 guide"],
    t3kAlt:
      "TONE3000 inside Pocket AMP Tools on a phone: the search box, the Trending, Latest, Favorites, Downloaded and Mine lists, and tones with their creator, kind and license, each with a Get button (example tones)",
    updateTitle: "How to update the firmware",
    steps: [
      <>Charge the pedal, connect it with a USB <strong>data</strong> cable and turn it on.</>,
      <>Close the M-VAVE app and anything else that uses MIDI.</>,
      <>Open Pocket AMP Tools. It detects the pedal and shows the installed version.</>,
      <>In the <strong>Firmware</strong> section, click <strong>Download from M-VAVE</strong>, or open a <code>.fwsc</code> file you already have.</>,
      <>Click <strong>Update firmware</strong> and wait about two minutes. The pedal restarts twice.</>,
      <>Click <strong>Restore my presets from before the update</strong>.</>,
    ],
    updateNote: (
      <>
        To see the installed version on the pedal, hold <strong>Home</strong> and press <strong>&gt;</strong>. Other
        brands, a stopped update and common errors are in the <a href="firmware-update.html">firmware update guide</a>.
      </>
    ),
    compareTitle: "Why not M-VAVE's updater",
    compareHead: ["M-VAVE updater", "Pocket AMP Tools"],
    compare: [
      ["Systems", "Windows only", "Windows, macOS, Linux, Android"],
      ["Firmware", "Bundled file, older than the downloads page at the time of writing", "Current official file from M-VAVE's server"],
      ["Presets", "Can be overwritten", "Backed up before, restored after"],
    ],
    faqTitle: "Questions",
    faq: [
      ["Does it work with my Donner Pocket AMP, Coolmusic PIXIE1 or New Bee SK17?", <>Yes. They are the same pedal as the M-VAVE Pocket AMP under another name, and owners of each one have updated theirs to firmware V1.05 with this app. Editing presets, backups and the library work the same on all of them. A firmware update asks for a separate confirmation, because afterwards the pedal reports itself as a Pocket AMP and there may be no firmware of the original brand to go back to.</>],
      ["My pedal has another brand on it. Will it work?", <>Probably, if it is a Pocket AMP inside. A pedal whose name is not on the list but keeps its presets like a Pocket AMP is detected as <em>presets only</em>: editing, backups and the library work, and firmware updates stay blocked until an owner confirms the name. A different pedal that speaks the same protocol would be bricked by this firmware, so it is refused. {report("Report yours on GitHub")} to get it listed.</>],
      ["How do I update the Pocket AMP firmware on a Mac or on Linux?", <>M-VAVE's updater runs only on Windows. This app runs on macOS 11 or newer, Linux, Windows and Android: connect the pedal with a USB data cable, open the <strong>Firmware</strong> section, click <strong>Download from M-VAVE</strong>, then <strong>Update firmware</strong>. On a Mac the app is not signed, so the first time right-click it and choose <strong>Open</strong>.</>],
      ["Will the update erase my presets?", <>A firmware update can overwrite some presets and their EQ. The app backs up all 80 presets and their EQ before updating, and restores only what changed. You can also save a backup to a file at any time.</>],
      ["Can I load my own IRs and NAM amp captures?", <>Yes. The <strong>Library</strong> section sends an impulse response to any of the 20 CAB slots and an A2 <code>.nam</code> capture to any of the 20 AMP slots. A WAV in any shape (another sample rate, stereo, 16-bit, longer) is converted to the one the pedal takes when you add it. The pedal cannot give a file back, so the app remembers which one went to which slot. <a href="ir-nam.html">The IR and NAM guide</a> has the details.</>],
      ["Can I get captures and IRs from TONE3000 without leaving the app?", <>Yes. In the <strong>Library</strong>, <strong>Get captures from TONE3000</strong> (or <strong>Get IRs from TONE3000</strong>) signs you in by approving a code on tone3000.com, so the app never sees your password. Then search all of TONE3000 or browse the lists, and <strong>Get</strong> puts the file in your library. <a href="tone3000.html">The TONE3000 guide</a></>],
      ["Can my phone and my computer share the library?", <>Yes. Pair them once on the <strong>Sync devices</strong> page by checking the same six-digit code on both screens. While the app is open on both, on the same network, the library, backups and preset names, notes and ratings stay the same on each, by themselves. No account or server: the devices talk to each other, encrypted. <a href="sync.html">How sync works</a></>],
      ["Does it work on Android or over Bluetooth?", <>Yes. On Android 8 or newer and on Linux the app reaches the pedal over Bluetooth to read, edit and write presets. Firmware updates always need the USB cable (an OTG cable on a phone). Windows and macOS use USB only.</>],
      ["Do I need a driver?", <>No. The pedal is a standard USB-MIDI device. Use a data cable: many USB cables only charge.</>],
      ["What if the update stops halfway?", <>Don't unplug in a hurry. Reconnect the pedal and click <strong>Detect pedal</strong>. A pedal left in update mode is shown as such, and <strong>Resume update</strong> writes the firmware again.</>],
      ["Is this an official app?", <>No. It is a free community tool under GPL-3.0, not affiliated with M-VAVE, Donner, Coolmusic or New Bee. It installs the official firmware file from M-VAVE and does not ship the firmware itself. Use it at your own risk.</>],
    ],
    footerNavLabel: "Guides",
    footerNav: [
      ["firmware-update.html", "Firmware update guide"],
      ["ir-nam.html", "IRs and NAM captures"],
      ["tone3000.html", "TONE3000"],
      ["sync.html", "Sync devices"],
      [REPO + "/releases", "All releases"],
    ],
    footer: (
      <>
        Pocket AMP Tools is open source (GPL-3.0). Found a problem or tested it on your pedal? {report("Tell us on GitHub")}.{" "}
        <a href={REPO + "#thanks"}>Thanks</a> to the owners who tested it on their own pedals. M-VAVE, Pocket AMP, Donner,
        Coolmusic PIXIE1 and New Bee SK17 are trademarks of their owners.
      </>
    ),
  },

  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    path: "pt-br/",
    title: "Editor de presets e atualização de firmware do Pocket AMP: M-VAVE, Donner, PIXIE1, SK17 · Pocket AMP Tools",
    description:
      "App gratuito e de código aberto para o pedal Pocket AMP, de qualquer marca: edite presets ao vivo, carregue capturas NAM e IRs do TONE3000 e atualize o firmware no Mac, Linux, Windows ou Android.",
    ogTitle: "Edite e atualize o seu Pocket AMP, seja qual for a marca",
    ogDescription:
      "Editor de presets e atualizador de firmware gratuito e de código aberto para o M-VAVE e o Donner Pocket AMP, o Coolmusic PIXIE1 e o New Bee SK17. macOS, Linux, Windows e Android.",
    ogAlt: "Pocket AMP Tools: a janela do editor de presets ao lado do ícone do app",
    skip: "Pular para o conteúdo",
    nav: [
      ["tone3000.html", "TONE3000"],
      ["ir-nam.html", "IRs e NAM"],
      ["sincronizar.html", "Sincronizar"],
      ["atualizar-firmware.html", "Guia do firmware"],
    ],
    other: { href: "../", label: "English", lang: "en" },
    download: "Baixar",
    h1: "Edite e atualize o seu Pocket AMP, seja qual for a marca",
    lead: (
      <>
        Um app gratuito e de código aberto que edita os 80 presets do pedal ao vivo, leva as capturas de amplificador e
        os IRs do <a href="tone3000.html">TONE3000</a> para o pedal, mantém celular e computador sincronizados e instala
        o firmware oficial (hoje a V1.05) por um cabo USB comum, sem drivers.
      </>
    ),
    cta: "Baixar grátis",
    source: "Código no GitHub",
    systemsLabel: "Sistemas",
    systems: ["Windows 10 e 11", "macOS 11+", "Linux x64 (AppImage)", "Android 8+ (APK)", "App em inglês"],
    shotAlt:
      "Janela do Pocket AMP Tools: o editor com os 80 presets, a cadeia de sinal e o modelo e os knobs do bloco aberto, tocados ao vivo no pedal",
    chainCaption:
      "Um preset é uma cadeia de seis blocos de efeito, mais um EQ. O Pocket AMP Tools edita cada bloco ao vivo e preenche dois deles com os seus próprios arquivos de som.",
    chain: [
      ["FX", "Gate, boost, compressor, drive"],
      ["AMP", "Amplificadores, ou suas capturas NAM em 20 slots", true],
      ["MOD", "Chorus, phaser, tremolo"],
      ["DLY", "Delay"],
      ["REV", "Reverb"],
      ["CAB", "Caixas, ou seus IRs em 20 slots", true],
    ],
    namesTitle: "Um pedal, quatro nomes",
    names: [
      ["M-VAVE Pocket AMP", "O pedal em que o app foi desenvolvido."],
      ["Donner Pocket AMP", "Atualizado para a V1.05 por um dono, presets mantidos."],
      ["Coolmusic PIXIE1", "Atualizado para a V1.05 por um dono."],
      ["New Bee SK17", "Atualizado para a V1.05 por um dono."],
    ],
    otherName: (
      <>
        O seu tem outro nome? Se ele guarda os presets como um Pocket AMP, o app edita, faz backup e carrega arquivos
        nele. A atualização de firmware fica desligada até um dono {report("relatar o modelo")}, porque o firmware
        errado inutilizaria um pedal diferente.
      </>
    ),
    affiliation:
      "O Pocket AMP Tools é uma ferramenta da comunidade, sem vínculo com M-VAVE, Donner, Coolmusic ou New Bee. Ele instala o arquivo de firmware oficial publicado pela M-VAVE e não distribui o firmware.",
    featuresTitle: "O que ele faz",
    features: [
      ["Editor de presets, ouvido ao vivo", <>Volume, cadeia de sinal, modelo e knobs de cada bloco, e o EQ. Cada mudança toca no pedal na hora, e nada é gravado até você mandar gravar.</>, true],
      ["Atualização de firmware com rede de segurança", <>O arquivo oficial da M-VAVE, conferido antes de ser enviado, com os seus presets guardados antes e restaurados depois. O app avisa quando o pedal já está na versão mais recente.</>, true],
      ["Seus IRs e capturas de amplificador", <>Envie impulse responses para os 20 slots de CAB e capturas <code>.nam</code> A2 para os 20 slots de AMP. Um WAV em qualquer formato é convertido para o pedal. <a href="ir-nam.html">Guia de IRs e NAM</a></>],
      ["TONE3000 dentro do app", <>Busque no TONE3000, veja o que está em alta, seus favoritos e downloads, e pegue uma captura ou um IR com um clique. <a href="tone3000.html">Guia do TONE3000</a></>],
      ["Nomes, notas e filtros", <>Dê a cada preset um nome, uma descrição, etiquetas e estrelas, e filtre a lista. Há atalhos de teclado para o editor inteiro.</>],
      ["Backups que dá para ler", <>Um backup é um arquivo JSON simples, com cada knob pelo nome, mais o nome, as etiquetas e a nota de cada preset. Um é feito antes de cada atualização de firmware.</>],
      ["Celular e computador em sintonia", <>Pareie os aparelhos uma vez; com o app aberto nos dois, a biblioteca, os backups e as notas dos presets se acompanham na sua rede. Sem conta, sem servidor. <a href="sincronizar.html">Como funciona</a></>],
      ["No celular, por Bluetooth", <>No Android e no Linux o editor também funciona por Bluetooth. Atualizar o firmware exige o cabo.</>],
      ["Um assistente, se você quiser", <>Descreva um som e um serviço de IA que você escolhe, com a sua própria chave, edita o preset para você. Fica desligado até você configurar.</>],
    ],
    phoneAlt: "Pocket AMP Tools no celular: um preset com nome e nota, a cadeia de sinal e os knobs do bloco AMP",
    t3kTitle: "TONE3000, dentro do app",
    t3kIntro: (
      <>
        O <a href="https://www.tone3000.com">TONE3000</a> é onde guitarristas compartilham capturas NAM gratuitas de
        amplificadores e pedais, e IRs de caixas. O Pocket AMP Tools mostra o TONE3000 na Library: entre uma vez
        aprovando um código em tone3000.com e busque um amplificador, um pedal ou um criador.
      </>
    ),
    t3kPoints: [
      <>Só aparece o que o pedal consegue tocar: capturas A2 para os slots de AMP, IRs para os slots de CAB.</>,
      <><strong>Get</strong> coloca na sua biblioteca, conferido como qualquer arquivo, pronto para mandar a um slot.</>,
      <>Capturas feitas junto com a caixa (<em>amp-cab</em>) desligam o bloco CAB do pedal, para o som não passar por duas caixas.</>,
      <>Cada tom mostra o criador e a licença, e abre em tone3000.com com um clique.</>,
    ],
    t3kLink: ["tone3000.html", "Ler o guia do TONE3000"],
    t3kAlt:
      "TONE3000 dentro do Pocket AMP Tools no celular: a busca, as listas Trending, Latest, Favorites, Downloaded e Mine, e tons com criador, tipo e licença, cada um com o botão Get (tons de exemplo)",
    updateTitle: "Como atualizar o firmware",
    steps: [
      <>Carregue o pedal, conecte com um cabo USB de <strong>dados</strong> e ligue.</>,
      <>Feche o app da M-VAVE e tudo o mais que use MIDI.</>,
      <>Abra o Pocket AMP Tools. Ele detecta o pedal e mostra a versão instalada.</>,
      <>Na seção <strong>Firmware</strong>, clique em <strong>Download from M-VAVE</strong>, ou abra um arquivo <code>.fwsc</code> que você já tenha.</>,
      <>Clique em <strong>Update firmware</strong> e espere uns dois minutos. O pedal reinicia duas vezes.</>,
      <>Clique em <strong>Restore my presets from before the update</strong>.</>,
    ],
    updateNote: (
      <>
        Para ver a versão instalada no pedal, segure <strong>Home</strong> e aperte <strong>&gt;</strong>. Outras marcas,
        atualização que parou no meio e erros comuns estão no <a href="atualizar-firmware.html">guia de atualização do firmware</a>.
      </>
    ),
    compareTitle: "Por que não o atualizador da M-VAVE",
    compareHead: ["Atualizador da M-VAVE", "Pocket AMP Tools"],
    compare: [
      ["Sistemas", "Só Windows", "Windows, macOS, Linux, Android"],
      ["Firmware", "Arquivo embutido, mais antigo que o da página de downloads quando este texto foi escrito", "Arquivo oficial atual, do servidor da M-VAVE"],
      ["Presets", "Podem ser sobrescritos", "Guardados antes, restaurados depois"],
    ],
    faqTitle: "Perguntas",
    faq: [
      ["Funciona com o meu Donner Pocket AMP, Coolmusic PIXIE1 ou New Bee SK17?", <>Sim. São o mesmo pedal que o M-VAVE Pocket AMP com outro nome, e donos de cada um já atualizaram o seu para o firmware V1.05 com este app. Edição de presets, backups e biblioteca funcionam igual em todos. A atualização de firmware pede uma confirmação separada, porque depois dela o pedal passa a se identificar como Pocket AMP e pode não existir firmware da marca original para voltar.</>],
      ["O meu pedal tem outra marca. Vai funcionar?", <>Provavelmente, se por dentro for um Pocket AMP. Um pedal cujo nome não está na lista, mas que guarda os presets como um Pocket AMP, é detectado como <em>presets only</em>: edição, backups e biblioteca funcionam, e a atualização de firmware fica bloqueada até um dono confirmar o nome. Um pedal diferente que fale o mesmo protocolo seria inutilizado por este firmware, por isso é recusado. {report("Relate o seu no GitHub")} para ele entrar na lista.</>],
      ["Como atualizar o firmware do Pocket AMP no Mac ou no Linux?", <>O atualizador da M-VAVE só roda no Windows. Este app roda no macOS 11 ou mais novo, no Linux, no Windows e no Android: conecte o pedal com um cabo USB de dados, abra a seção <strong>Firmware</strong>, clique em <strong>Download from M-VAVE</strong> e depois em <strong>Update firmware</strong>. No Mac o app não é assinado, então na primeira vez clique com o botão direito nele e escolha <strong>Abrir</strong>.</>],
      ["A atualização apaga os meus presets?", <>Uma atualização de firmware pode sobrescrever alguns presets e o EQ deles. O app faz backup dos 80 presets e do EQ antes de atualizar e restaura só o que mudou. Você também pode salvar um backup em arquivo quando quiser.</>],
      ["Posso carregar os meus IRs e capturas NAM?", <>Sim. A seção <strong>Library</strong> envia um IR para os 20 slots de CAB e uma captura <code>.nam</code> A2 para os 20 slots de AMP. Um WAV em qualquer formato (outra taxa de amostragem, estéreo, 16 bits, mais longo) é convertido para o formato do pedal quando você adiciona. O pedal não devolve o arquivo, então o app lembra qual foi para qual slot. Veja o <a href="ir-nam.html">guia de IRs e capturas NAM</a>.</>],
      ["Dá para pegar capturas e IRs do TONE3000 sem sair do app?", <>Sim. Na <strong>Library</strong>, <strong>Get captures from TONE3000</strong> (ou <strong>Get IRs from TONE3000</strong>) faz o login aprovando um código em tone3000.com, então o app nunca vê a sua senha. Depois é buscar em todo o TONE3000 ou navegar pelas listas, e o <strong>Get</strong> coloca o arquivo na sua biblioteca. <a href="tone3000.html">Guia do TONE3000</a></>],
      ["O celular e o computador podem dividir a biblioteca?", <>Sim. Pareie os dois uma vez na página <strong>Sync devices</strong>, conferindo o mesmo código de seis dígitos nas duas telas. Com o app aberto nos dois, na mesma rede, a biblioteca, os backups e os nomes, notas e estrelas dos presets ficam iguais em cada um, sozinhos. Sem conta nem servidor: os aparelhos conversam entre si, com criptografia. <a href="sincronizar.html">Como funciona</a></>],
      ["Funciona no Android ou por Bluetooth?", <>Sim. No Android 8 ou mais novo e no Linux o app alcança o pedal por Bluetooth para ler, editar e gravar presets. Atualizar o firmware sempre exige o cabo USB (um cabo OTG no celular). Windows e macOS usam só USB.</>],
      ["Preciso de driver?", <>Não. O pedal é um dispositivo USB-MIDI padrão. Use um cabo de dados: muitos cabos USB só carregam.</>],
      ["E se a atualização parar no meio?", <>Não desconecte com pressa. Reconecte o pedal e clique em <strong>Detect pedal</strong>. Um pedal que ficou no modo de atualização aparece assim, e <strong>Resume update</strong> grava o firmware de novo.</>],
      ["O app tem versão em português?", <>Ainda não: a interface está em inglês. Este site e os guias mostram os nomes dos botões como aparecem na tela.</>],
      ["É um app oficial?", <>Não. É uma ferramenta gratuita da comunidade, sob a GPL-3.0, sem vínculo com M-VAVE, Donner, Coolmusic ou New Bee. Ela instala o arquivo de firmware oficial da M-VAVE e não distribui o firmware. Use por sua conta e risco.</>],
    ],
    footerNavLabel: "Guias",
    footerNav: [
      ["atualizar-firmware.html", "Guia de atualização do firmware"],
      ["ir-nam.html", "IRs e capturas NAM"],
      ["tone3000.html", "TONE3000"],
      ["sincronizar.html", "Sincronizar aparelhos"],
      [REPO + "/releases", "Todas as versões"],
    ],
    footer: (
      <>
        O Pocket AMP Tools é código aberto (GPL-3.0). Achou um problema ou testou no seu pedal? {report("Conte no GitHub")}.{" "}
        <a href={REPO + "#thanks"}>Obrigado</a> aos donos que testaram nos próprios pedais. M-VAVE, Pocket AMP, Donner,
        Coolmusic PIXIE1 e New Bee SK17 são marcas dos respectivos donos.
      </>
    ),
  },
};
