import { Injectable } from '@angular/core';

export interface Course {
  id: number;
  name: string;
  duration: string;
  price: number;
  hours: number;
  description: string;
  syllabus: string[];
  level?: string;
  topics?: string[];
  requirements: string[];
  formId: string;
}

export interface Diploma {
  id: number;
  name: string;
  totalDuration: string;
  totalPrice: number;
  description: string;
  courses: number[];
  icon?: string;
  color?: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class DataService {
  // Full courses dataset provided by the user
  private courses: Course[] = [
  {
    "id": 1,
    "name": "أساسيات قواعد البيانات",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 24,
    "description": "تعلم أساسيات قواعد البيانات ونظم إدارة قواعد البيانات العلائقية (بيانات توضيحية).",
    "syllabus": ["مقدمة في قواعد البيانات", "SQL الأساسي"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_1"
  },
  {
    "id": 2,
    "name": "Power BI",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "تصور البيانات وتحليلها باستخدام Power BI (بيانات توضيحية).",
    "syllabus": ["مقدمة في Power BI", "إنشاء التقارير"],
    "requirements": ["معرفة أساسية ببرنامج Excel"],
    "formId": "FORM_ID_2"
  },
  {
    "id": 3,
    "name": "Python للتحليل",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "استخدام Python في تحليل البيانات باستخدام المكتبات (بيانات توضيحية).",
    "syllabus": ["مقدمة في Python", "Pandas و NumPy"],
    "requirements": ["معرفة أساسية بالبرمجة"],
    "formId": "FORM_ID_3"
  },
  {
    "id": 4,
    "name": "HTML & CSS",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 20,
    "description": "بناء صفحات الويب باستخدام HTML وCSS (بيانات توضيحية).",
    "syllabus": ["HTML الأساسي", "CSS الأساسي", "التجاوب مع الشاشات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_4"
  },
  {
    "id": 5,
    "name": "Bootstrap",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "استخدام إطار عمل Bootstrap لتصميم واجهات متجاوبة (بيانات توضيحية).",
    "syllabus": ["مقدمة في Bootstrap", "المكونات الأساسية"],
    "requirements": ["معرفة HTML & CSS"],
    "formId": "FORM_ID_5"
  },
  {
    "id": 6,
    "name": "JavaScript",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "تعلم JavaScript لإنشاء صفحات ويب تفاعلية (بيانات توضيحية).",
    "syllabus": ["JavaScript الأساسي", "DOM Manipulation"],
    "requirements": ["معرفة HTML & CSS"],
    "formId": "FORM_ID_6"
  },
  {
    "id": 7,
    "name": "Angular",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 25,
    "description": "تطوير تطبيقات الويب باستخدام Angular Framework (بيانات توضيحية).",
    "syllabus": ["مقدمة في Angular", "Components", "Routing"],
    "requirements": ["معرفة JavaScript", "TypeScript الأساسي"],
    "formId": "FORM_ID_7"
  },
  {
    "id": 8,
    "name": "React",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 25,
    "description": "تطوير واجهات المستخدم باستخدام مكتبة React (بيانات توضيحية).",
    "syllabus": ["مقدمة في React", "Components", "Hooks"],
    "requirements": ["معرفة JavaScript"],
    "formId": "FORM_ID_8"
  },
  {
    "id": 9,
    "name": "Photoshop",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 18,
    "description": "تعلم أساسيات التصميم باستخدام Adobe Photoshop (بيانات توضيحية).",
    "syllabus": ["واجهة البرنامج", "الأدوات الأساسية", "التعديل على الصور"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_9"
  },
  {
    "id": 10,
    "name": "Moho",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 18,
    "description": "تعلم فنون الرسوم المتحركة باستخدام برنامج Moho (بيانات توضيحية).",
    "syllabus": ["مقدمة في Moho", "التحريك الأساسي"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_10"
  },
  {
    "id": 11,
    "name": "Filmora",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 18,
    "description": "تحرير الفيديو والمونتاج باستخدام برنامج Filmora (بيانات توضيحية).",
    "syllabus": ["القص والدمج", "إضافة المؤثرات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_11"
  },
  {
    "id": 12,
    "name": "أنظمة التشغيل والشبكات",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 18,
    "description": "مقدمة في أنظمة التشغيل ومفاهيم الشبكات الأساسية (بيانات توضيحية).",
    "syllabus": ["مكونات نظام التشغيل", "مقدمة في الشبكات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_12"
  },
  {
    "id": 13,
    "name": "الخوارزميات وهياكل البيانات",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 18,
    "description": "تعلم أساسيات تصميم الخوارزميات وهياكل البيانات (بيانات توضيحية).",
    "syllabus": ["مقدمة في الخوارزميات", "القوائم والمصفوفات"],
    "requirements": ["معرفة أساسية بالبرمجة"],
    "formId": "FORM_ID_13"
  },
  {
    "id": 14,
    "name": "JavaScript + LocalStorage",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "تعلم JavaScript مع التركيز على تخزين البيانات محلياً باستخدام LocalStorage (بيانات توضيحية).",
    "syllabus": ["JavaScript المتقدم", "استخدام LocalStorage"],
    "requirements": ["معرفة JavaScript الأساسي"],
    "formId": "FORM_ID_14"
  },
  {
    "id": 15,
    "name": "SQL Server",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 24,
    "description": "تعلم العمل مع نظام SQL Server لإدارة قواعد البيانات (بيانات توضيحية).",
    "syllabus": ["SQL الأساسي", "استخدام SQL Server"],
    "requirements": ["معرفة أساسيات قواعد البيانات"],
    "formId": "FORM_ID_15"
  },
  {
    "id": 16,
    "name": "WordPress",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 12,
    "description": "إنشاء وإدارة مواقع الويب باستخدام نظام إدارة المحتوى WordPress (بيانات توضيحية).",
    "syllabus": ["تثبيت ووردبريس", "الثيمات والإضافات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_16"
  },
  {
    "id": 17,
    "name": "C++ أساسيات",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 32,
    "description": "تعلم أساسيات لغة البرمجة C++ (بيانات توضيحية).",
    "syllabus": ["المتغيرات وأنواع البيانات", "التحكم في سير البرنامج"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_17"
  },
  {
    "id": 18,
    "name": "أساسيات الخوارزميات والشبكات",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 20,
    "description": "مقدمة مدمجة في الخوارزميات ومفاهيم الشبكات (بيانات توضيحية).",
    "syllabus": ["مقدمة في الخوارزميات", "مقدمة في الشبكات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_18"
  },
  {
    "id": 19,
    "name": "قواعد البيانات SQL Server",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "تعمُّق في استخدام SQL Server في تطوير تطبيقات الويب (بيانات توضيحية).",
    "syllabus": ["الاستعلامات المتقدمة", "الإجراءات المخزنة"],
    "requirements": ["معرفة SQL الأساسي"],
    "formId": "FORM_ID_19"
  },
  {
    "id": 20,
    "name": "C# & OOP",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "تعلم لغة C# ومفاهيم البرمجة الشيئية (OOP) (بيانات توضيحية).",
    "syllabus": ["C# الأساسي", "مفاهيم OOP"],
    "requirements": ["معرفة أساسية بالبرمجة"],
    "formId": "FORM_ID_20"
  },
  {
    "id": 21,
    "name": "C# متقدم",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "مواضيع متقدمة في لغة C# (بيانات توضيحية).",
    "syllabus": ["LINQ", "Asynchronous Programming"],
    "requirements": ["معرفة C# & OOP"],
    "formId": "FORM_ID_21"
  },
  {
    "id": 22,
    "name": "ASP.NET MVC",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "تطوير تطبيقات الويب باستخدام نمط ASP.NET MVC (بيانات توضيحية).",
    "syllabus": ["مقدمة في MVC", "النماذج والمتحكمات"],
    "requirements": ["معرفة C# متقدم"],
    "formId": "FORM_ID_22"
  },
  {
    "id": 23,
    "name": "Entity Framework & APIs",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "التعامل مع قواعد البيانات باستخدام Entity Framework وبناء الـ APIs (بيانات توضيحية).",
    "syllabus": ["مقدمة في EF Core", "بناء RESTful APIs"],
    "requirements": ["معرفة ASP.NET MVC"],
    "formId": "FORM_ID_23"
  },
  {
    "id": 24,
    "name": "Angular + TypeScript",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 50,
    "description": "تطوير تطبيقات الويب باستخدام Angular ولغة TypeScript (بيانات توضيحية).",
    "syllabus": ["TypeScript الأساسي", "Angular Advanced"],
    "requirements": ["معرفة JavaScript"],
    "formId": "FORM_ID_24"
  },
  {
    "id": 25,
    "name": "مقدمة وإنشاء دوائر بسيطة",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 8,
    "description": "مقدمة في إنترنت الأشياء والتعامل مع الدوائر الإلكترونية الأساسية (بيانات توضيحية).",
    "syllabus": ["مفهوم الـ IoT", "المكونات الإلكترونية"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_25"
  },
  {
    "id": 26,
    "name": "برمجة Arduino",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 12,
    "description": "تعلم برمجة لوحات Arduino (بيانات توضيحية).",
    "syllabus": ["مقدمة في Arduino IDE", "التحكم في المخرجات"],
    "requirements": ["معرفة أساسية بالبرمجة"],
    "formId": "FORM_ID_26"
  },
  {
    "id": 27,
    "name": "المستشعرات والدوائر المتقدمة",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 10,
    "description": "التعامل مع أنواع مختلفة من المستشعرات والدوائر المعقدة (بيانات توضيحية).",
    "syllabus": ["أنواع المستشعرات", "التوصيل والبرمجة"],
    "requirements": ["معرفة برمجة Arduino"],
    "formId": "FORM_ID_27"
  },
  {
    "id": 28,
    "name": "مشروع تطبيقي متكامل",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 10,
    "description": "تطبيق عملي متكامل يجمع كل المفاهيم التي تم تعلمها (بيانات توضيحية).",
    "syllabus": ["تحديد المشروع", "التنفيذ والاختبار"],
    "requirements": ["اجتياز الكورسات السابقة"],
    "formId": "FORM_ID_28"
  },
  {
    "id": 29,
    "name": "أساسيات Dart",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "تعلم أساسيات لغة Dart، لغة البرمجة المستخدمة في Flutter (بيانات توضيحية).",
    "syllabus": ["المتغيرات والدوال", "البرمجة الشيئية في Dart"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_29"
  },
  {
    "id": 30,
    "name": "Widgets & Layouts",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "بناء واجهات المستخدم في Flutter باستخدام الـ Widgets والتخطيطات (بيانات توضيحية).",
    "syllabus": ["Stateless وStateful Widgets", "أنواع التخطيطات"],
    "requirements": ["معرفة أساسيات Dart"],
    "formId": "FORM_ID_30"
  },
  {
    "id": 31,
    "name": "قواعد البيانات",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "التعامل مع قواعد البيانات المحلية والشبكية في تطبيقات Flutter (بيانات توضيحية).",
    "syllabus": ["Sqflite", "Firebase/Firestore"],
    "requirements": ["معرفة Widgets & Layouts"],
    "formId": "FORM_ID_31"
  },
  {
    "id": 32,
    "name": "مشاريع تطبيقات صغيرة",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 20,
    "description": "تطبيقات عملية صغيرة لدمج المفاهيم التي تم تعلمها (بيانات توضيحية).",
    "syllabus": ["تطبيق قائمة مهام", "تطبيق طقس"],
    "requirements": ["اجتياز الكورسات السابقة"],
    "formId": "FORM_ID_32"
  },
  {
    "id": 33,
    "name": "الشبكات الأساسية",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 24,
    "description": "أساسيات الشبكات ونموذج OSI وبروتوكولات الإنترنت (بيانات توضيحية).",
    "syllabus": ["نموذج OSI", "عنونة IP"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_33"
  },
  {
    "id": 34,
    "name": "إدارة الأنظمة والدعم الفني",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 24,
    "description": "إدارة أنظمة التشغيل (Windows/Linux) ومهارات الدعم الفني (بيانات توضيحية).",
    "syllabus": ["إدارة المستخدمين", "استكشاف الأخطاء وإصلاحها"],
    "requirements": ["معرفة بالشبكات الأساسية"],
    "formId": "FORM_ID_34"
  },
  {
    "id": 35,
    "name": "الشبكات المتقدمة + CCNA",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 50,
    "description": "مواضيع متقدمة في الشبكات وإعداد لشهادة CCNA (بيانات توضيحية).",
    "syllabus": ["Routing و Switching", "بروتوكولات التوجيه"],
    "requirements": ["معرفة بالشبكات الأساسية"],
    "formId": "FORM_ID_35"
  },
  {
    "id": 36,
    "name": "الأمن السيبراني المتقدم",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 50,
    "description": "تقنيات الأمن السيبراني المتقدمة والاختراق الأخلاقي (بيانات توضيحية).",
    "syllabus": ["Cryptography", "Penetration Testing"],
    "requirements": ["معرفة بالشبكات المتقدمة"],
    "formId": "FORM_ID_36"
  },
  {
    "id": 37,
    "name": "دورة Optical Fiber",
    "duration": "أسبوعين",
    "price": 0,
    "hours": 24,
    "description": "دورة متخصصة في أساسيات وتطبيقات الألياف البصرية (بيانات توضيحية).",
    "syllabus": ["مبادئ الألياف البصرية", "التركيب والصيانة"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_37"
  },
  {
    "id": 38,
    "name": "المساحة التقليدية والأجهزة",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 50,
    "description": "أساسيات الرفع المساحي واستخدام الأجهزة المساحية التقليدية (بيانات توضيحية).",
    "syllabus": ["الميزانية", "جهاز التوتال ستيشن"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_38"
  },
  {
    "id": 39,
    "name": "التحليل المكاني + Civil 3D",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 50,
    "description": "التحليل المكاني باستخدام نظم المعلومات الجغرافية وبرنامج Civil 3D (بيانات توضيحية).",
    "syllabus": ["مقدمة في التحليل المكاني", "استخدام Civil 3D"],
    "requirements": ["معرفة أساسيات المساحة"],
    "formId": "FORM_ID_39"
  },
  {
    "id": 40,
    "name": "GIS المؤسسي + ArcGIS Pro",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 50,
    "description": "نظم المعلومات الجغرافية على مستوى المؤسسات واستخدام برنامج ArcGIS Pro (بيانات توضيحية).",
    "syllabus": ["GIS Server", "تطبيقات ArcGIS Pro"],
    "requirements": ["معرفة التحليل المكاني"],
    "formId": "FORM_ID_40"
  },
  {
    "id": 41,
    "name": "Illustrator",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 18,
    "description": "تعلم أساسيات التصميم المتجه باستخدام Adobe Illustrator (بيانات توضيحية).",
    "syllabus": ["واجهة البرنامج", "الأدوات الأساسية للرسم المتجه"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_41"
  },
  {
    "id": 42,
    "name": "AutoCAD",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 20,
    "description": "الرسم الهندسي ثنائي وثلاثي الأبعاد باستخدام برنامج AutoCAD (بيانات توضيحية).",
    "syllabus": ["الرسم ثنائي الأبعاد", "الأبعاد والطبقات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_42"
  },
  {
    "id": 43,
    "name": "Revit",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 36,
    "description": "النمذجة والمعلومات الإنشائية (BIM) باستخدام برنامج Revit (بيانات توضيحية).",
    "syllabus": ["مقدمة في BIM", "نمذجة العناصر"],
    "requirements": ["معرفة أساسيات الرسم الهندسي"],
    "formId": "FORM_ID_43"
  },
  {
    "id": 44,
    "name": "SketchUp",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 20,
    "description": "النمذجة ثلاثية الأبعاد السريعة باستخدام برنامج SketchUp (بيانات توضيحية).",
    "syllabus": ["واجهة البرنامج", "أدوات النمذجة"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_44"
  },
  {
    "id": 45,
    "name": "3Ds Max",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 36,
    "description": "النمذجة والعرض ثلاثي الأبعاد الاحترافي باستخدام 3Ds Max (بيانات توضيحية).",
    "syllabus": ["النمذجة المتقدمة", "الإضاءة والمواد"],
    "requirements": ["معرفة أساسيات النمذجة"],
    "formId": "FORM_ID_45"
  },
  {
    "id": 46,
    "name": "Lumion + التحليل الهندسي",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 36,
    "description": "إخراج وتصيير المناظر المعمارية باستخدام Lumion وإجراء تحليل هندسي (بيانات توضيحية).",
    "syllabus": ["الإخراج في Lumion", "مبادئ التحليل الهندسي"],
    "requirements": ["معرفة ببرامج النمذجة ثلاثية الأبعاد"],
    "formId": "FORM_ID_46"
  },
  {
    "id": 47,
    "name": "أساسيات الأوفيس والإكسل",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 55,
    "description": "تعلم أساسيات برامج الأوفيس والتعمق في استخدام برنامج الإكسل (بيانات توضيحية).",
    "syllabus": ["Word الأساسي", "Excel الأساسي"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_47"
  },
  {
    "id": 48,
    "name": "الإكسل المتقدم والتحليل المالي",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 32,
    "description": "استخدام الإكسل في التحليل المالي والتقارير المتقدمة (بيانات توضيحية).",
    "syllabus": ["دوال الإكسل المتقدمة", "النماذج المالية"],
    "requirements": ["معرفة Excel الأساسي"],
    "formId": "FORM_ID_48"
  },
  {
    "id": 49,
    "name": "برامج المحاسبة المتخصصة (Odoo)",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "تعلم استخدام برامج المحاسبة المتخصصة مثل Odoo (بيانات توضيحية).",
    "syllabus": ["مقدمة في Odoo", "إدارة الحسابات"],
    "requirements": ["معرفة محاسبية أساسية"],
    "formId": "FORM_ID_49"
  },
  {
    "id": 50,
    "name": "سكراتش للأطفال: المستوى الأول (المبتدئ)",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 10,
    "description": "أساسيات البرمجة للأطفال باستخدام سكراتش - المستوى الأول (بيانات توضيحية).",
    "syllabus": ["مقدمة في سكراتش", "التحريك الأساسي"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_50"
  },
  {
    "id": 51,
    "name": "سكراتش للأطفال: المستوى الثاني (المتوسط)",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 15,
    "description": "مفاهيم برمجية متوسطة باستخدام سكراتش (بيانات توضيحية).",
    "syllabus": ["المتغيرات", "التحكم في سير البرنامج"],
    "requirements": ["اجتياز المستوى الأول"],
    "formId": "FORM_ID_51"
  },
  {
    "id": 52,
    "name": "سكراتش للأطفال: المستوى الثالث (المتقدم)",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 15,
    "description": "مشاريع متقدمة وتفاعلية باستخدام سكراتش (بيانات توضيحية).",
    "syllabus": ["الأحداث المتقدمة", "بناء الألعاب"],
    "requirements": ["اجتياز المستوى الثاني"],
    "formId": "FORM_ID_52"
  },
  {
    "id": 53,
    "name": "بايثون للأطفال: المرحلة الأولى",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 24,
    "description": "تعلم أساسيات لغة بايثون للأطفال (بيانات توضيحية).",
    "syllabus": ["مقدمة في بايثون", "المدخلات والمخرجات"],
    "requirements": ["لا توجد متطلبات مسبقة"],
    "formId": "FORM_ID_53"
  },
  {
    "id": 54,
    "name": "لغة C للأطفال: المرحلة الثانية",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 32,
    "description": "مقدمة في لغة C للأطفال (بيانات توضيحية).",
    "syllabus": ["مقدمة في لغة C", "الدوال"],
    "requirements": ["معرفة بلغة برمجية سابقة"],
    "formId": "FORM_ID_54"
  },
  {
    "id": 55,
    "name": "لغة C++ للأطفال: المرحلة الثالثة",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 32,
    "description": "مقدمة في لغة C++ للأطفال (بيانات توضيحية).",
    "syllabus": ["مقدمة في C++", "البرمجة الشيئية الأساسية"],
    "requirements": ["معرفة بلغة C"],
    "formId": "FORM_ID_55"
  },
  {
    "id": 56,
    "name": "تعلم الآلة: الأساسيات الرياضية والبرمجية",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 30,
    "description": "الأساسيات الرياضية والبرمجية الضرورية لتعلم الآلة (بيانات توضيحية).",
    "syllabus": ["الجبر الخطي الأساسي", "مكتبات Python"],
    "requirements": ["معرفة برمجية أساسية"],
    "formId": "FORM_ID_56"
  },
  {
    "id": 57,
    "name": "تعلم الآلة: التعلم الخاضع للإشراف",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "التعمق في خوارزميات التعلم الخاضع للإشراف (بيانات توضيحية).",
    "syllabus": ["الانحدار (Regression)", "التصنيف (Classification)"],
    "requirements": ["اجتياز مرحلة الأساسيات"],
    "formId": "FORM_ID_57"
  },
  {
    "id": 58,
    "name": "تعلم الآلة: التعلم غير الخاضع للإشراف وتحسين النماذج",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "خوارزميات التعلم غير الخاضع للإشراف وتحسين أداء النماذج (بيانات توضيحية).",
    "syllabus": ["التجميع (Clustering)", "تقليل الأبعاد", "تحسين الـ Hyperparameters"],
    "requirements": ["اجتياز مرحلة التعلم الخاضع للإشراف"],
    "formId": "FORM_ID_58"
  },
  {
    "id": 59,
    "name": "الشبكات العصبية والتعلم العميق",
    "duration": "يُحدد لاحقاً",
    "price": 0,
    "hours": 40,
    "description": "مقدمة في الشبكات العصبية والتعلم العميق (Deep Learning) (بيانات توضيحية).",
    "syllabus": ["مقدمة في الشبكات العصبية", "Keras و TensorFlow"],
    "requirements": ["اجتياز مرحلة التعلم غير الخاضع للإشراف"],
    "formId": "FORM_ID_59"
  }
];

  private diplomas: Diploma[] = [
    {
      id: 1,
      name: 'تحليل البيانات',
      totalDuration: '3 شهور ونصف',
      totalPrice: 2800,
      description: 'احترف تحليل البيانات باستخدام أدوات متقدمة مثل Python وPower BI وقواعد البيانات.',
      courses: [1, 2, 3],
      icon: '📊',
      color: '#3498db',
      image: 'https://picsum.photos/id/1011/800/520'
    },
    {
      id: 2,
      name: 'تطوير الواجهة الأمامية',
      totalDuration: '6 شهور',
      totalPrice: 4400,
      description: 'تصميم وتطوير واجهات المستخدم التفاعلية باستخدام HTML, CSS, JavaScript, Bootstrap, Angular, و React.',
      courses: [4, 5, 6, 7, 8],
      icon: '💻',
      color: '#2ecc71',
      image: 'https://picsum.photos/id/1012/800/520'
    },
    {
      id: 3,
      name: 'التصميم الجرافيكي',
      totalDuration: '2 شهور',
      totalPrice: 1800,
      description: 'احترف التصميم الجرافيكي والمونتاج باستخدام Photoshop, Moho, و Filmora.',
      courses: [9, 10, 11],
      icon: '🎨',
      color: '#e74c3c',
      image: 'https://picsum.photos/id/1013/800/520'
    },
    {
      id: 4,
      name: 'أساسيات البرمجيات',
      totalDuration: '7 شهور',
      totalPrice: 5700,
      description: 'تغطية شاملة لأساسيات البرمجيات: أنظمة التشغيل، الشبكات، الخوارزميات، هياكل البيانات، تطوير الويب، وقواعد البيانات.',
      courses: [12, 13, 4, 14, 15, 5, 16, 17],
      icon: '💡',
      color: '#f1c40f',
      image: 'https://picsum.photos/id/1016/800/520'
    },
    {
      id: 5,
      name: 'Full Stack .NET',
      totalDuration: '10 شهور',
      totalPrice: 8000,
      description: 'تطوير تطبيقات ويب متكاملة (Full Stack) باستخدام تقنيات .NET: C#, SQL Server, ASP.NET MVC, Entity Framework, APIs, و Angular.',
      courses: [18, 19, 20, 21, 22, 23, 24],
      icon: '⚡',
      color: '#9b59b6',
      image: 'https://picsum.photos/id/1018/800/520'
    },
    {
      id: 6,
      name: 'إنترنت الأشياء',
      totalDuration: 'شهر ونصف',
      totalPrice: 6000,
      description: 'تطبيقات ومشاريع عملية في مجال إنترنت الأشياء (IoT) باستخدام Arduino والمستشعرات.',
      courses: [25, 26, 27, 28],
      icon: '📡',
      color: '#1abc9c',
      image: 'https://picsum.photos/id/1020/800/520'
    },
    {
      id: 7,
      name: 'Flutter',
      totalDuration: '4 شهور ونصف',
      totalPrice: 3400,
      description: 'تطوير تطبيقات الهواتف الذكية متعددة المنصات باستخدام Flutter ولغة Dart.',
      courses: [29, 30, 31, 32],
      icon: '📱',
      color: '#34495e',
      image: 'https://picsum.photos/id/1024/800/520'
    },
    {
      id: 8,
      name: 'الشبكات وأمن المعلومات',
      totalDuration: '6 شهور + أسبوعين (دورة Optical Fiber)',
      totalPrice: 9000,
      description: 'الاحتراف في الشبكات وإدارة الأنظمة (CCNA) والأمن السيبراني المتقدم، بالإضافة إلى دورة متخصصة في الألياف البصرية.',
      courses: [33, 34, 35, 36, 37],
      icon: '🔒',
      color: '#f39c12',
      image: 'https://picsum.photos/id/1027/800/520'
    },
    {
      id: 9,
      name: 'الرفع المساحي وGIS',
      totalDuration: '6 شهور',
      totalPrice: 6000,
      description: 'تغطية شاملة للمساحة التقليدية، التحليل المكاني باستخدام Civil 3D، ونظم المعلومات الجغرافية (GIS) باستخدام ArcGIS Pro.',
      courses: [38, 39, 40],
      icon: '🗺️',
      color: '#2980b9',
      image: 'https://picsum.photos/id/1033/800/520'
    },
    {
      id: 10,
      name: 'النمذجة ثلاثية الأبعاد',
      totalDuration: '7 شهور ونصف',
      totalPrice: 6600,
      description: 'احتراف التصميم والنمذجة ثلاثية الأبعاد باستخدام Photoshop, Illustrator, AutoCAD, Revit, SketchUp, 3Ds Max, و Lumion.',
      courses: [9, 41, 42, 43, 44, 45, 46],
      icon: '🏰',
      color: '#8e44ad',
      image: 'https://picsum.photos/id/1035/800/520'
    },
    {
      id: 11,
      name: 'اللغات، إعداد المدربين، وإدارة المشاريع وإدارة الأعمال',
      totalDuration: 'غير محدد',
      totalPrice: 0,
      description: 'مسار إداري ومهاري شامل: المهارات الشخصية والقيادية، إعداد المدربين (TOT)، إدارة المشاريع، برامج اللغات، وإدارة الأعمال المصغرة (Mini MBA).',
      courses: [],
      icon: '🗣️',
      color: '#e67e22',
      image: 'https://picsum.photos/id/1036/800/520'
    },
    {
      id: 12,
      name: 'الأوفيس المتقدم، الإكسل، وبرامج المحاسبة',
      totalDuration: '5 شهور',
      totalPrice: 4300,
      description: 'تطوير المهارات المكتبية والمالية: الأوفيس، الإكسل المتقدم، التحليل المالي، وبرامج المحاسبة المتخصصة (Odoo).',
      courses: [47, 48, 49],
      icon: '📈',
      color: '#7f8c8d',
      image: 'https://picsum.photos/id/1038/800/520'
    },
    {
      id: 13,
      name: 'سكراتش للأطفال – رحلة إلى عالم البرمجة الممتع',
      totalDuration: 'شهر ونصف',
      totalPrice: 1600,
      description: 'تعليم أساسيات البرمجة للأطفال باستخدام سكراتش على ثلاثة مستويات.',
      courses: [50, 51, 52],
      icon: '🕹️',
      color: '#c0392b',
      image: 'https://picsum.photos/id/1040/800/520'
    },
    {
      id: 14,
      name: 'لغات البرمجة للأطفال – بايثون، C، وC++',
      totalDuration: '4 شهور',
      totalPrice: 3500,
      description: 'تعليم لغات البرمجة الأساسية (بايثون، C، و C++) للأطفال والمراهقين على ثلاث مراحل.',
      courses: [53, 54, 55],
      icon: '🐍',
      color: '#3498db',
      image: 'https://picsum.photos/id/1042/800/520'
    },
    {
      id: 15,
      name: 'تعلم الآلة للمبتدئين (Machine Learning for Beginners)',
      totalDuration: '6 شهور',
      totalPrice: 4400,
      description: 'مقدمة شاملة لتعلم الآلة (ML): الأساسيات، التعلم الخاضع وغير الخاضع للإشراف، والتعلم العميق.',
      courses: [56, 57, 58, 59],
      icon: '🧠',
      color: '#27ae60',
      image: 'https://picsum.photos/id/1044/800/520'
    }
  ];

  getDiplomas(): Diploma[] {
    return this.diplomas;
  }

  getDiplomaById(id: number): Diploma | undefined {
    return this.diplomas.find(d => d.id === id);
  }

  getCourseById(id: number): Course | undefined {
    if (this.courses && this.courses.length) {
      return this.courses.find(c => c.id === id);
    }
    // Fallback: generate a placeholder course if the courses list is empty
    return {
      id,
      name: `كورس ${id}`,
      duration: 'يُحدد لاحقاً',
      price: 0,
      hours: 0,
      description: 'وصف الكورس سيُضاف لاحقاً.',
      syllabus: [],
      requirements: [],
      formId: ''
    } as Course;
  }

  getCoursesByIds(ids: number[]): Course[] {
    if (this.courses && this.courses.length) {
      return this.courses.filter(c => ids.includes(c.id));
    }
    // Fallback: generate placeholder course objects for requested ids
    return ids.map(id => ({
      id,
      name: `كورس ${id}`,
      duration: 'يُحدد لاحقاً',
      price: 0,
      hours: 0,
      description: 'وصف الكورس سيُضاف لاحقاً.',
      syllabus: [],
      requirements: [],
      formId: ''
    } as Course));
  }

  getAllCourses(): Course[] {
    return this.courses;
  }
}