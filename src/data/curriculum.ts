export type UnitCategory = 'Tasarım' | 'Mühendislik' | 'Dijital' | 'Girişim';

export interface KeyTerm {
  term: string;
  definition: string;
}

export interface UnitSection {
  heading: string;
  body: string;
  example: string;
  takeaways: string[];
}

export interface MiniCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CurriculumUnit {
  id: string;
  number: string;
  title: string;
  category: UnitCategory;
  gradeInfo: string;
  readMinutes: number;
  summary: string;
  imageKey?: 'heroMakerStudio' | 'topicRoboticsAi' | 'topicSustainableEnergy' | 'topic3dDesignCad' | 'gameArcadeTrophy';
  diagramType: 'design-cycle' | 'ergonomics' | 'machines' | 'energy' | 'cad-3d' | 'robotics-ai' | 'innovation' | 'fundamentals';
  keyTerms: KeyTerm[];
  sections: UnitSection[];
  miniCheck: MiniCheck;
}

export const CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    id: 'unite-1-temeller',
    number: '01',
    title: 'Teknoloji ve Tasarımın Temelleri',
    category: 'Tasarım',
    gradeInfo: '7. ve 8. Sınıf',
    readMinutes: 5,
    summary:
      'Bilim, teknoloji ve tasarım arasındaki ilişkiyi; icat ile buluş farkını ve teknolojinin günlük yaşamımıza etkilerini keşfedin.',
    imageKey: 'heroMakerStudio',
    diagramType: 'fundamentals',
    keyTerms: [
      {
        term: 'Teknoloji',
        definition: 'İnsanların ihtiyaçlarını karşılamak ve yaşamını kolaylaştırmak için bilimsel bilgiyi kullanarak ürettiği araç, yöntem ve sistemlerin bütünüdür.',
      },
      {
        term: 'Tasarım',
        definition: 'Bir sorunu çözmek veya estetik ve işlevsel bir ürün ortaya koymak amacıyla zihinde kurgulanan plan ve oluşturma sürecidir.',
      },
      {
        term: 'Buluş (İcat)',
        definition: 'Daha önce var olmayan bir tekniği, ürünü veya yöntemi ilk kez ortaya koymaktır. Örneğin matbaa, ampul veya telefon.',
      },
      {
        term: 'Teknoloji Okuryazarlığı',
        definition: 'Teknolojik araçları amacına uygun, güvenli, etik ve eleştirel bir bakış açısıyla kullanabilme ve yönetebilme becerisidir.',
      },
    ],
    sections: [
      {
        heading: 'Bilim, Teknoloji ve Tasarım Üçgeni',
        body: 'Bilim doğadaki olayları anlamaya ve açıklamaya çalışır ("Neden?" sorusunu sorar). Teknoloji ise bu bilimsel bilgiyi insanların işine yarayacak pratik çözümlere dönüştürür ("Nasıl yapılır?" sorusunu yanıtlar). Tasarım ise bu çözümün hem kullanışlı hem de göze hitap eden biçimini şekillendirir.',
        example: 'Bilim elektrik akımının yasalarını keşfeder; teknoloji elektrikli motoru üretir; tasarım ise sessiz, hafif ve ergonomik bir saç kurutma makinesine dönüştürür.',
        takeaways: [
          'Bilim bilgi üretir, teknoloji çözüm üretir.',
          'İyi bir tasarım hem işlevsel (kullanışlı) hem de estetik olmalıdır.',
          'Teknolojik ürünler zamanla kullanıcı ihtiyaçlarına göre evrimleşir.',
        ],
      },
      {
        heading: 'Teknolojinin Olumlu ve Olumsuz Etkileri',
        body: 'Teknoloji sağlık, iletişim, ulaşım ve eğitimde devrim yaratırken; bilinçsiz kullanım sonucunda elektronik atık, ekran bağımlılığı, hareketsiz yaşam ve gizlilik sorunları doğurabilir. Teknoloji ve Tasarım dersinin temel amacı, sorunlara duyarlı ve sürdürülebilir çözümler geliştiren bireyler yetiştirmektir.',
        example: 'Akıllı saatler nabzımızı takip edip acil durumlarda yardım çağırabilirken, aşırı bildirimler odaklanma süremizi azaltabilir.',
        takeaways: [
          'Her yeni teknoloji beraberinde yeni sorumluluklar getirir.',
          'Etik ve çevre dostu teknoloji kullanımı sürdürülebilir bir gelecek sağlar.',
        ],
      },
    ],
    miniCheck: {
      question: 'Aşağıdakilerden hangisi "Bilim" ile "Teknoloji" arasındaki ilişkiyi en doğru şekilde açıklar?',
      options: [
        'Bilim doğadaki gerçekleri araştırır; teknoloji bu bilgiyi insan yararına ürüne dönüştürür.',
        'Teknoloji yalnızca bilgisayarlardan oluşur; bilim ise sadece deney yapmaktır.',
        'Bilim ve teknoloji birbirinden tamamen bağımsız alanlardır.',
        'Tasarım yalnızca ürünün rengini seçme işlemidir.',
      ],
      correctIndex: 0,
      explanation: 'Bilim evreni anlamaya yönelik bilgi üretir; teknoloji ise bu bilimsel bilgileri insan ihtiyaçlarını çözen ürün ve sistemlere dönüştürür.',
    },
  },
  {
    id: 'unite-2-tasarim-sureci',
    number: '02',
    title: 'Tasarım Süreci ve Temel İlkeler',
    category: 'Tasarım',
    gradeInfo: '7. Sınıf Temel',
    readMinutes: 6,
    summary:
      'Bir fikrin sorundan prototipe dönüşüm yolculuğunu ve denge, vurgu, ritim, oran-orantı gibi temel tasarım ilkelerini öğrenin.',
    diagramType: 'design-cycle',
    keyTerms: [
      {
        term: 'Tasarım Döngüsü',
        definition: 'Sorunu belirlemeden başlayıp araştırma, fikir üretme, çizim, prototip geliştirme ve test etme adımlarını izleyen yinelemeli süreçtir.',
      },
      {
        term: 'Prototip',
        definition: 'Seri üretime geçmeden önce ürünün çalışma mantığını ve boyutlarını test etmek amacıyla yapılan ilk örnek modeldir.',
      },
      {
        term: 'Beyin Fırtınası',
        definition: 'Bir soruna çözüm bulmak için grup içinde yargılamadan çok sayıda yaratıcı fikir üretme tekniğidir.',
      },
      {
        term: 'Oran ve Orantı',
        definition: 'Ürünü oluşturan parçaların hem kendi aralarındaki hem de bütünle olan büyüklük uyumudur.',
      },
    ],
    sections: [
      {
        heading: '6 Adımlı Tasarım Süreci',
        body: 'Başarılı bir ürün tesadüfen ortaya çıkmaz. İlk olarak günlük yaşamda gözlemlenen bir ihtiyaç veya sorun net biçimde tanımlanır. Ardından mevcut çözümler araştırılır, eskiz defterine birden fazla taslak çizilir, en uygun fikir seçilerek basit malzemelerle prototip yapılır ve gerçek kullanıcılarla test edilip iyileştirilir.',
        example: 'Çantasında kitapları ezilen bir öğrenci önce sorunu tanımlar, bölmeli destek aparatı eskizleri çizer, mukavvadan prototip yapar ve ağırlık testi uygular.',
        takeaways: [
          'Test aşamasında hata bulmak başarısızlık değil, tasarımı güçlendirme fırsatıdır.',
          'Eskiz çizimi hızlı düşünmeyi ve fikirleri görselleştirmeyi sağlar.',
        ],
      },
      {
        heading: 'Temel Tasarım İlkeleri ve Elemanları',
        body: 'Nokta, çizgi, biçim, renk, doku ve boşluk tasarımın yapı taşlarıdır. Bu elemanları uyumlu hale getirmek için denge (simetrik/asimetrik), vurgu (odak noktası oluşturma), ritim (tekrar eden hareket hissi), kontrast ve bütünlük ilkelerinden yararlanırız.',
        example: 'Bir okul afişinde başlığın büyük ve canlı renkte yazılması "vurgu", kenar boşluklarının eşit bırakılması ise "denge" ilkesidir.',
        takeaways: [
          'Denge göze güven ve düzen hissi verir.',
          'Vurgu kullanıcının dikkatini en önemli parçaya yönlendirir.',
          'Bütünlük tüm parçaların tek bir aileye ait görünmesini sağlar.',
        ],
      },
    ],
    miniCheck: {
      question: 'Tasarım sürecinde seri üretime geçmeden önce hataları görmek ve işlevi denemek için yapılan ilk modele ne ad verilir?',
      options: ['Marka tescili', 'Prototip', 'Ritim', 'Ambalaj'],
      correctIndex: 1,
      explanation: 'Prototip, tasarımın gerçeğe dönüştürülmeden önce test edilmesi ve eksikliklerinin giderilmesi amacıyla üretilen ilk çalışma modelidir.',
    },
  },
  {
    id: 'unite-3-ergonomi',
    number: '03',
    title: 'Ergonomi ve Antropometri',
    category: 'Tasarım',
    gradeInfo: '7. ve 8. Sınıf',
    readMinutes: 5,
    summary:
      'İnsan vücut ölçülerine uygun, yormayan, sağlıklı ve herkes tarafından kolayca kullanılabilen ürün tasarım kurallarını inceleyin.',
    diagramType: 'ergonomics',
    keyTerms: [
      {
        term: 'Ergonomi',
        definition: 'Ürünlerin, çalışma ortamlarının ve sistemlerin insan anatomisine, fizyolojisine ve psikolojisine en uygun şekilde tasarlanması bilimidir.',
      },
      {
        term: 'Antropometri',
        definition: 'İnsan vücudunun boy, kol uzunluğu, el genişliği, oturma yüksekliği gibi fiziksel ölçülerini inceleyen bilim dalıdır.',
      },
      {
        term: 'Evrensel Tasarım',
        definition: 'Yaş, boy veya fiziksel engel gözetmeksizin ürünlerin ve mekanların herkes tarafından eşit ve rahat kullanılabilmesini hedefler.',
      },
    ],
    sections: [
      {
        heading: 'Ürünü İnsana Uydurmak',
        body: 'Ergonominin temel ilkesi "insanı ürüne değil, ürünü insana uydurmak"tır. Yanlış tasarlanmış bir okul sırası bel ve boyun ağrısına yol açarken, doğru sırt eğimine ve ayarlanabilir yüksekliğe sahip bir sandalye uzun süre sağlıklı çalışmayı destekler.',
        example: 'Dikey (ergonomik) bilgisayar fareleri el bileğinin doğal duruşunu koruyarak bilek sinirlerindeki baskıyı azaltır.',
        takeaways: [
          'Statik antropometri duran/oturan insan ölçülerini, dinamik antropometri hareket halindeki erişim mesafelerini ölçer.',
          'Kulp, tutamaç ve düğmeler ortalama el yapısına uygun olmalıdır.',
        ],
      },
      {
        heading: 'Engelsiz ve Evrensel Tasarım',
        body: 'Kaldırım rampaları, sesli yaya geçitleri, kabartmalı (Braille) asansör tuşları ve kolay kavranan kalın tutamaklı kalemler evrensel tasarımın en güzel örnekleridir. Bir ürün engelli bireyler için erişilebilir olduğunda aslında herkes için daha kullanışlı hale gelir.',
        example: 'Geniş ve sürgülü otomatik kapılar hem tekerlekli sandalye kullananlar hem de elleri dolu alışveriş yapanlar için kolaylık sağlar.',
        takeaways: [
          'Evrensel tasarım kimseyi dışlamaz ve ek uyum aparatı gerektirmez.',
          'Kontrast renkler ve net semboller görme kolaylığı sağlar.',
        ],
      },
    ],
    miniCheck: {
      question: 'İnsan vücudunun el genişliği, kol uzunluğu ve oturma yüksekliği gibi ölçülerini inceleyen bilim dalı hangisidir?',
      options: ['Antropometri', 'Jeotermal', 'Algoritma', 'Aerodinamik'],
      correctIndex: 0,
      explanation: 'Antropometri insan vücut ölçülerini belirler; ergonomi ise bu ölçüleri kullanarak insan sağlığına uygun ürünler tasarlar.',
    },
  },
  {
    id: 'unite-4-muhendislik-malzeme',
    number: '04',
    title: 'Basit Makineler ve Malzeme Bilimi',
    category: 'Mühendislik',
    gradeInfo: '7. ve 8. Sınıf',
    readMinutes: 7,
    summary:
      'Kaldıraç, makara ve dişli çark mekanizmaları ile ahşaptan grafene kadar modern mühendislik malzemelerini tanıyın.',
    diagramType: 'machines',
    keyTerms: [
      {
        term: 'Kaldıraç',
        definition: 'Bir destek noktası etrafında dönebilen sert çubuktan oluşan ve uygulanan kuvvetin yönünü veya büyüklüğünü değiştiren basit makinedir.',
      },
      {
        term: 'Kuvvet Kazancı',
        definition: 'Yükün uygulanan kuvvete oranıdır. Kuvvet kolu destek noktasına göre ne kadar uzunsa o kadar az kuvvetle ağır yük kaldırılır.',
      },
      {
        term: 'Kompozit Malzeme',
        definition: 'İki veya daha fazla farklı malzemenin üstün özelliklerini birleştirmek amacıyla makro düzeyde bir araya getirilmesiyle üretilen malzemedir.',
      },
      {
        term: 'Akıllı Malzeme',
        definition: 'Sıcaklık, ışık, basınç veya elektrik gibi dış uyaranlara tepki vererek şeklini veya rengini değiştirebilen ileri teknoloji malzemelerdir.',
      },
    ],
    sections: [
      {
        heading: 'Mekanizmalar ve Hareket İletimi',
        body: 'Basit makineler işten veya enerjiden kazanç sağlamaz; ancak kuvvetten ya da yoldan kazanç sağlayarak iş yapma kolaylığı sunar. Dişli çarklar dönme hızını ve yönünü değiştirirken, kasnak ve kayış sistemleri hareketi uzak noktalara aktarır.',
        example: 'Bisiklet vites sistemi, küçük ve büyük dişli çarkların oranını değiştirerek yokuş çıkarken daha az kuvvet harcamanızı sağlar.',
        takeaways: [
          'Kaldıraçta Kuvvet × Kuvvet Kolu = Yük × Yük Kolu dengesi geçerlidir.',
          'Eğik düzlem yüksek bir yere çıkarken yolu uzatır ama gereken kuvveti azaltır.',
        ],
      },
      {
        heading: 'Doğru Tasarım İçin Doğru Malzeme',
        body: 'Her ürünün amacına göre seçilmesi gereken ideal bir malzemesi vardır. Ahşap işlenmesi kolay ve sıcak bir dokuya sahipken, alüminyum hafif ve paslanmazdır. Günümüzde uçak gövdelerinde hafifliği ve dayanıklılığı nedeniyle karbon fiber kompozitler tercih edilmektedir.',
        example: 'Güneş ışığına çıkınca koyulaşan fotokromik gözlük camları ve büküldükten sonra ısıtılınca eski haline dönen Nitinol teller akıllı malzemelerdir.',
        takeaways: [
          'Malzeme seçiminde dayanıklılık, ağırlık, maliyet ve geri dönüştürülebilirlik dikkate alınır.',
          'Biyoplastikler doğada çözünen çevreci alternatifler sunar.',
        ],
      },
    ],
    miniCheck: {
      question: 'Bir tahterevalli veya kaldıraçta ağır bir yükü daha az kuvvetle kaldırmak için destek noktası nereye yakın olmalıdır?',
      options: ['Kuvvet uygulanan uca', 'Yükün bulunduğu tarafa', 'Tam ortaya her zaman', 'Destek noktası sonucu değiştirmez'],
      correctIndex: 1,
      explanation: 'Destek noktası yüke yaklaştıkça kuvvet kolu uzar; böylece daha küçük bir kuvvetle büyük yükleri dengeleyebiliriz.',
    },
  },
  {
    id: 'unite-5-enerji-surdurulebilirlik',
    number: '05',
    title: 'Enerji ve Sürdürülebilir Tasarım',
    category: 'Mühendislik',
    gradeInfo: '8. Sınıf Ağırlıklı',
    readMinutes: 6,
    summary:
      'Yenilenebilir enerji kaynaklarını, enerji dönüşümlerini, geri dönüşüm ile ileri dönüşüm farkını ve ekolojik tasarımı keşfedin.',
    imageKey: 'topicSustainableEnergy',
    diagramType: 'energy',
    keyTerms: [
      {
        term: 'Yenilenebilir Enerji',
        definition: 'Güneş, rüzgar, su akışı, jeotermal ısı ve biyokütle gibi doğada sürekli kendini yenileyen temiz enerji kaynaklarıdır.',
      },
      {
        term: 'İleri Dönüşüm (Upcycling)',
        definition: 'Atık veya kullanılmayan eşyaları eritip parçalamadan yaratıcı tasarımla daha yüksek değerli yeni bir ürüne dönüştürmektir.',
      },
      {
        term: 'Sürdürülebilirlik',
        definition: 'Bugünün ihtiyaçlarını gelecek nesillerin kaynaklarını tüketmeden ve doğaya zarar vermeden karşılayabilme anlayışıdır.',
      },
    ],
    sections: [
      {
        heading: 'Temiz Enerji Dönüşüm Sistemleri',
        body: 'Enerji yoktan var olmaz, ancak bir türden başka bir türe dönüşür. Güneş panelleri (fotovoltaik hücreler) ışık enerjisini doğrudan elektrik enerjisine çevirir. Rüzgar türbinleri ise havanın kinetik enerjisini kanatlar aracılığıyla mekanik dönmeye, ardından jeneratörle elektriğe dönüştürür.',
        example: 'Okul bahçelerindeki güneş enerjili aydınlatma direkleri gündüz bataryayı şarj edip gece elektrik şebekesine ihtiyaç duymadan ışık verir.',
        takeaways: [
          'Fosil yakıtlar (kömür, petrol) tükenir ve sera gazı salımına neden olur.',
          'Güneş, rüzgar ve hidroelektrik enerji kaynakları doğa dostudur.',
        ],
      },
      {
        heading: 'Sıfır Atık ve Döngüsel Tasarım',
        body: 'Geri dönüşümde cam veya plastik fabrikada eritilerek ham maddeye çevrilirken; ileri dönüşümde eski bir bisiklet tekerleği şık bir duvar saatine dönüştürülür. Tasarımcılar artık "beşikten beşiğe" yaklaşımıyla tamir edilebilir ve parçaları ayrılabilir ürünler geliştiriyor.',
        example: 'Eski kot pantolonlardan dayanıklı kalemlik veya sırt çantası dikmek harika bir ileri dönüşüm projesidir.',
        takeaways: [
          'Azalt (Reduce), Yeniden Kullan (Reuse), Geri Dönüştür (Recycle) temel kuraldır.',
          'Ekolojik ayak izini küçültmek tasarım aşamasında başlar.',
        ],
      },
    ],
    miniCheck: {
      question: 'Kullanılmış cam şişeleri fabrikada eritmeden temizleyip boyayarak dekoratif masa lambasına dönüştürmek hangi kavrama örnektir?',
      options: ['İleri dönüşüm (Upcycling)', 'Fosil yakıt tüketimi', 'Kısa devre', 'Mekanik aşınma'],
      correctIndex: 0,
      explanation: 'Atık malzemeyi ham maddeye parçalamadan yaratıcı biçimde daha değerli bir ürüne dönüştürmeye ileri dönüşüm (upcycling) denir.',
    },
  },
  {
    id: 'unite-6-3b-mimari',
    number: '06',
    title: 'Teknik Çizim, 3B Modelleme ve Mimari',
    category: 'Tasarım',
    gradeInfo: '7. ve 8. Sınıf',
    readMinutes: 6,
    summary:
      'Ölçekli teknik çizim kurallarını, izometrik görünüşü, 3B yazıcı teknolojisini ve sürdürülebilir akıllı şehir mimarisini öğrenin.',
    imageKey: 'topic3dDesignCad',
    diagramType: 'cad-3d',
    keyTerms: [
      {
        term: 'Teknik Çizim',
        definition: 'Bir ürünün veya yapının ölçülerini, görünüşlerini ve detaylarını uluslararası standart sembol ve çizgilerle anlatan mühendislik dilidir.',
      },
      {
        term: 'Ölçek (Örn: 1:100)',
        definition: 'Gerçek nesnenin kağıt veya ekrana çizilirken belirli bir oranda küçültülmesi veya büyütülmesidir. 1:100 ölçeğinde çizimdeki 1 cm, gerçekte 100 cm (1 m) demektir.',
      },
      {
        term: 'Katmanlı Üretim (3B Yazıcı)',
        definition: 'Bilgisayarda hazırlanan 3 boyutlu dijital modelin PLA veya reçine gibi malzemelerle katman katman üst üste basılarak gerçek nesneye dönüştürülmesidir.',
      },
    ],
    sections: [
      {
        heading: 'Görünüş Çıkarma ve İzometrik Bakış',
        body: 'Bir nesneyi her yönüyle hatasız üretebilmek için genellikle Ön, Üst ve Sol Yan görünüşleri çizilir. İzometrik çizim ise nesneyi 30 derecelik açılarla üç boyutlu göstererek tasarımı ilk bakışta anlaşılır kılar.',
        example: 'Tinkercad veya Blender gibi yazılımlarda küp, silindir ve boşluk şekillerini birleştirerek kendi telefon standınızı 3B modelleyebilirsiniz.',
        takeaways: [
          'Kesik çizgiler cismin arkasında kalan görünmeyen kenarları gösterir.',
          '3B modelleme hataları fiziksel üretimden önce dijital ortamda tespit etmeyi sağlar.',
        ],
      },
      {
        heading: 'Yeşil ve Akıllı Mimari Tasarım',
        body: 'Modern mimari yalnızca güzel binalar değil, enerji üreten, yağmur suyunu toplayan, güneş ışığından maksimum yararlanan ve engelli erişimine uygun yaşam alanları tasarlar. Yeşil çatılar binaların yazın serin, kışın sıcak kalmasına yardımcı olur.',
        example: 'Binaların güney cephesine geniş pencereler koymak kışın doğal ısınma sağlayarak enerji tasarrufu yaratır.',
        takeaways: [
          'Mimari maketler 1:50 veya 1:100 ölçeğinde hazırlanır.',
          'Akıllı şehirlerde trafik, aydınlatma ve atık yönetimi sensörlerle optimize edilir.',
        ],
      },
    ],
    miniCheck: {
      question: '1:50 ölçekle çizilmiş bir oda planında duvar uzunluğu kağıt üzerinde 8 cm ölçülüyorsa, bu duvarın gerçek uzunluğu kaç metredir?',
      options: ['2 metre', '4 metre', '8 metre', '40 metre'],
      correctIndex: 1,
      explanation: '1:50 ölçeğinde 8 cm × 50 = 400 cm eder. 400 cm ise 4 metreye eşittir.',
    },
  },
  {
    id: 'unite-7-kodlama-robotik-yz',
    number: '07',
    title: 'Kodlama, Robotik, Yapay Zeka ve Siber Güvenlik',
    category: 'Dijital',
    gradeInfo: 'Tüm Sınıflar + Güncel Teknoloji',
    readMinutes: 7,
    summary:
      'Algoritma mantığını, sensör-aktüatör dünyasını, Yapay Zeka çalışma prensibini, IoT sistemlerini ve dijital güvenliği öğrenin.',
    imageKey: 'topicRoboticsAi',
    diagramType: 'robotics-ai',
    keyTerms: [
      {
        term: 'Algoritma',
        definition: 'Bir problemi çözmek veya belirli bir görevi tamamlamak için izlenen mantıksal, sıralı ve net adımlar dizisidir.',
      },
      {
        term: 'Sensör (Algılayıcı)',
        definition: 'Çevredeki ışık, ses, mesafe, sıcaklık veya hareket gibi fiziksel değişimleri algılayıp elektrik sinyaline çeviren elektronik bileşendir.',
      },
      {
        term: 'Yapay Zeka (AI)',
        definition: 'Bilgisayarların verilerden öğrenerek örüntü tanıması, tahmin yürütmesi ve insan benzeri karar destek süreçleri gerçekleştirmesidir.',
      },
      {
        term: 'Nesnelerin İnterneti (IoT)',
        definition: 'Ev aletleri, tarım sensörleri veya araçların internet ağı üzerinden birbirleriyle veri paylaşıp uzaktan kontrol edilebilmesidir.',
      },
    ],
    sections: [
      {
        heading: 'Robotik Sistemlerde Girdi - İşlem - Çıktı',
        body: 'Bir robot veya akıllı cihaz üç temel adımda çalışır: Önce sensörlerden veri alır (Girdi: ultrasonik sensör 15 cm önünde engel görür). Ardından mikrodenetleyici (örneğin Arduino veya micro:bit) kodlanan algoritmaya göre karar verir (İşlem: "Eğer mesafe < 20 cm ise dur ve sağa dön"). Son olarak motorlara sinyal gönderir (Çıktı: tekerlekler yön değiştirir).',
        example: 'Otomatik gece lambası LDR ışık sensörüyle karanlığı algılar ve LED lambayı kendiliğinden yakar.',
        takeaways: [
          'Koşul ifadeleri (Eğer / Değilse) robotların çevreye uyum sağlamasını sağlar.',
          'Döngüler tekrarlayan görevleri kısa kodlarla çözmemize yarar.',
        ],
      },
      {
        heading: 'Yapay Zeka, Bulut ve Siber Güvenlik',
        body: 'Yapay zeka sistemleri büyük veri kümelerinden örnekler inceleyerek öğrenir (Makine Öğrenmesi). Bulut bilişim sayesinde dosya ve uygulamalara her cihazdan erişiriz. Ancak güçlü şifreler kullanmak, iki faktörlü doğrulama açmak ve kişisel verileri paylaşmamak dijital vatandaşlığın temel kurallarıdır.',
        example: 'Tarımda dronelarla çekilen yaprak fotoğraflarını inceleyen yapay zeka modelleri bitki hastalıklarını erken tespit edebilir.',
        takeaways: [
          'Yapay zeka araçlarını eleştirel düşünme ile doğrulayarak kullanmalıyız.',
          'Güçlü şifre büyük/küçük harf, rakam ve sembol içermeli, kişiye özel olmalıdır.',
        ],
      },
    ],
    miniCheck: {
      question: 'Akıllı bir serada toprağın nem oranını ölçerek mikrodenetleyiciye bilgi gönderen parça aşağıdakilerden hangisidir?',
      options: ['Sensör (Algılayıcı)', 'Step Motor', '3B Yazıcı Nozulu', 'Dişli Çark'],
      correctIndex: 0,
      explanation: 'Sensörler ortamdaki fiziksel verileri (nem, sıcaklık, ışık, mesafe) algılayıp kontrol kartına iletir.',
    },
  },
  {
    id: 'unite-8-inovasyon-patent',
    number: '08',
    title: 'İnovasyon, Patent ve Girişimcilik',
    category: 'Girişim',
    gradeInfo: '8. Sınıf Temel',
    readMinutes: 6,
    summary:
      'Özgün fikirleri değere dönüştürme (inovasyon), patent ve marka tescili süreçleri ile başarılı girişimcilik adımlarını keşfedin.',
    diagramType: 'innovation',
    keyTerms: [
      {
        term: 'İnovasyon (Yenilikçilik)',
        definition: 'Yeni veya önemli ölçüde iyileştirilmiş bir ürün, hizmet ya da sürecin geliştirilip toplumsal ve ekonomik değere dönüştürülmesidir.',
      },
      {
        term: 'Patent',
        definition: 'Yeni, buluş basamağı içeren ve sanayiye uygulanabilir bir buluşun sahibine belirli süreyle tanınan yasal koruma ve tekel hakkıdır.',
      },
      {
        term: 'Faydalı Model',
        definition: 'Patentten daha kısa sürede ve daha az maliyetle, özellikle küçük ve orta ölçekli yenilikçi ürün geliştirmelerini koruyan belgedir.',
      },
      {
        term: 'Marka ve Tasarım Tescili',
        definition: 'Marka bir işletmenin ürünlerini ayırt eden ad/logoyu; Tasarım Tescili ise ürünün dış görünümünü ve estetik biçimini korur.',
      },
    ],
    sections: [
      {
        heading: 'İcat mı, İnovasyon mu?',
        body: 'Tekerleği ilk kez bulmak icattır; tekerleğe kauçuk lastik ekleyip yol tutuşunu artırmak veya bavulun altına küçük tekerlekler koyarak taşımayı kolaylaştırmak ise inovasyondur. İnovasyon yalnızca üründe değil; üretim sürecinde, pazarlama yönteminde veya hizmet sunumunda da yapılabilir.',
        example: 'El Cezeri 12. yüzyılda otomatik su saatleri ve robotik düzenekler geliştirerek sibernetiğin öncüsü olmuştur; günümüzde genç girişimciler bu mirası yazılım ve robotik projelerle sürdürüyor.',
        takeaways: [
          'Türkiye’de fikri ve sınai mülkiyet hakları Türk Patent ve Marka Kurumu (TÜRKPATENT) tarafından tescil edilir.',
          'Buluşunuzu kamuya açıklamadan önce patent başvurusu yapmak haklarınızı korur.',
        ],
      },
      {
        heading: 'Tasarım Odaklı Girişimcilik',
        body: 'Bir girişimci sorunu fark eder, hedef kitlesini belirler, ürünün maliyetini hesaplar, çevreye etkisini gözetir ve değer önerisini net şekilde sunar. İyi bir sunumda ürünün hangi sorunu çözdüğü, neden farklı olduğu ve nasıl üretileceği açıkça anlatılır.',
        example: 'Güneş enerjili akıllı çöp kutusu tasarlayan bir öğrenci ekibi; belediyelere daha az yakıt harcayan toplama rotası sunarak sürdürülebilir bir girişim kurabilir.',
        takeaways: [
          'Girişimcilik cesaret, empati, planlama ve takım çalışması gerektirir.',
          'Ürün ambalajı hem ürünü korumalı hem de geri dönüştürülebilir olmalıdır.',
        ],
      },
    ],
    miniCheck: {
      question: 'Bir işletmenin ürün ve hizmetlerini diğerlerinden ayırt eden özgün adı ve logosunu koruma altına alan hak hangisidir?',
      options: ['Marka Tescili', 'Antropometri', 'İzometrik Görünüş', 'Eğik Düzlem'],
      correctIndex: 0,
      explanation: 'Marka Tescili ürün veya hizmetin adını, logosunu ve ayırt edici işaretlerini yasal koruma altına alır; ürünün teknik işleyişini ise Patent korur.',
    },
  },
];
