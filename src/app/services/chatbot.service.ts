import { Injectable } from '@angular/core';

export interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface CourseInfo {
  name: string;
  duration: string;
  price: number;
  description: string;
  diploma: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  
  // بيانات من ملف الورد
  private coursesData: CourseInfo[] = [
    {
      name: 'أساسيات قواعد البيانات',
      duration: '24 ساعة',
      price: 800,
      description: 'تعلم أساسيات قواعد البيانات ونظم إدارة قواعد البيانات العلائقية',
      diploma: 'تحليل البيانات'
    },
    {
      name: 'Power BI',
      duration: '30 ساعة',
      price: 1000,
      description: 'تصور البيانات وتحليلها باستخدام Power BI',
      diploma: 'تحليل البيانات'
    },
    {
      name: 'Python للتحليل',
      duration: '30 ساعة',
      price: 1200,
      description: 'استخدام Python في تحليل البيانات باستخدام المكتبات مثل Pandas وNumPy',
      diploma: 'تحليل البيانات'
    },
    {
      name: 'HTML & CSS',
      duration: '20 ساعة',
      price: 900,
      description: 'بناء صفحات الويب باستخدام HTML وCSS',
      diploma: 'تطوير الواجهة الأمامية'
    },
    {
      name: 'JavaScript',
      duration: '40 ساعة',
      price: 1500,
      description: 'تعلم JavaScript لإنشاء صفحات ويب تفاعلية',
      diploma: 'تطوير الواجهة الأمامية'
    },
    {
      name: 'Angular',
      duration: '25 ساعة',
      price: 1300,
      description: 'تطوير تطبيقات الويب باستخدام Angular Framework',
      diploma: 'تطوير الواجهة الأمامية'
    },
    {
      name: 'Photoshop',
      duration: '18 ساعة',
      price: 900,
      description: 'تعلم أساسيات التصميم باستخدام Adobe Photoshop',
      diploma: 'التصميم الجرافيكي'
    },
    {
      name: 'Moho',
      duration: '18 ساعة',
      price: 900,
      description: 'تعلم الرسوم المتحركة باستخدام Moho',
      diploma: 'التصميم الجرافيكي'
    },
    {
      name: 'C++ أساسيات',
      duration: '32 ساعة',
      price: 1400,
      description: 'تعلم أساسيات البرمجة باستخدام لغة C++',
      diploma: 'أساسيات البرمجيات'
    },
    {
      name: 'تعلم الآلة للمبتدئين',
      duration: '30 ساعة',
      price: 1500,
      description: 'مقدمة في تعلم الآلة والخوارزميات الأساسية',
      diploma: 'تعلم الآلة'
    }
  ];

  private diplomasData = [
    { name: 'تحليل البيانات', duration: '3 شهور ونصف', price: 2800, courses: 3 },
    { name: 'تطوير الواجهة الأمامية', duration: '6 شهور', price: 4400, courses: 5 },
    { name: 'التصميم الجرافيكي', duration: '2 شهور', price: 1800, courses: 3 },
    { name: 'أساسيات البرمجيات', duration: '7 شهور', price: 5700, courses: 8 },
    { name: 'Full Stack .NET', duration: '10 شهور', price: 8000, courses: 6 },
    { name: 'تعلم الآلة', duration: '6 شهور', price: 4400, courses: 4 }
  ];

  // كلمات مفتاحية للردود
  private keywords = {
    greeting: ['مرحبا', 'اهلا', 'السلام', 'hello', 'hi', 'اهلين'],
    thanks: ['شكرا', 'متشكر', 'thanks', 'thank you'],
    price: ['سعر', 'تكلفة', 'كم السعر', 'التكلفة', 'السعر', 'ثمن'],
    duration: ['مدة', 'كم المدة', 'المدة', 'المدة الزمنية', 'الوقت'],
    courses: ['كورسات', 'دورات', 'كورس', 'دورة', 'الدورات', 'الكورسات'],
    diplomas: ['دبلومات', 'دبلومة', 'دبلوم', 'الدبلومات', 'الدبلومة'],
    registration: ['تسجيل', 'كيف اسجل', 'طريقة التسجيل', 'التسجيل', 'سجل'],
    contact: ['اتصال', 'رقم', 'تليفون', 'هاتف', 'التواصل', 'اتصل'],
    help: ['مساعدة', 'help', 'مساعدة', 'دعم', 'مساعدة']
  };

  constructor() { }

  // دالة الرد على الرسائل
  getResponse(userMessage: string): string {
    const message = userMessage.toLowerCase();
    
    // 1. ردود الترحيب
    if (this.containsAny(message, this.keywords.greeting)) {
      return this.getGreetingResponse();
    }
    
    // 2. ردود الشكر
    if (this.containsAny(message, this.keywords.thanks)) {
      return 'العفو! أنا هنا لمساعدتك. هل لديك أي استفسار آخر؟';
    }
    
    // 3. استفسارات عن الأسعار
    if (this.containsAny(message, this.keywords.price)) {
      return this.getPriceResponse(message);
    }
    
    // 4. استفسارات عن المدة
    if (this.containsAny(message, this.keywords.duration)) {
      return this.getDurationResponse(message);
    }
    
    // 5. استفسارات عن الكورسات
    if (this.containsAny(message, this.keywords.courses)) {
      return this.getCoursesResponse(message);
    }
    
    // 6. استفسارات عن الدبلومات
    if (this.containsAny(message, this.keywords.diplomas)) {
      return this.getDiplomasResponse(message);
    }
    
    // 7. استفسارات عن التسجيل
    if (this.containsAny(message, this.keywords.registration)) {
      return this.getRegistrationResponse();
    }
    
    // 8. استفسارات عن التواصل
    if (this.containsAny(message, this.keywords.contact)) {
      return this.getContactResponse();
    }
    
    // 9. طلب المساعدة
    if (this.containsAny(message, this.keywords.help)) {
      return this.getHelpResponse();
    }
    
    // 10. البحث عن كورس محدد
    const courseMatch = this.findCourse(message);
    if (courseMatch) {
      return this.formatCourseInfo(courseMatch);
    }
    
    // 11. البحث عن دبلومة محددة
    const diplomaMatch = this.findDiploma(message);
    if (diplomaMatch) {
      return this.formatDiplomaInfo(diplomaMatch);
    }
    
    // 12. رد افتراضي
    return this.getDefaultResponse();
  }

  // البحث عن كورس
  private findCourse(message: string): CourseInfo | null {
    for (const course of this.coursesData) {
      if (message.includes(course.name.toLowerCase()) || 
          course.name.toLowerCase().includes(message)) {
        return course;
      }
    }
    return null;
  }

  // البحث عن دبلومة
  private findDiploma(message: string): any | null {
    for (const diploma of this.diplomasData) {
      if (message.includes(diploma.name.toLowerCase()) || 
          diploma.name.toLowerCase().includes(message)) {
        return diploma;
      }
    }
    return null;
  }

  // التحقق من احتواء الرسالة على كلمات
  private containsAny(message: string, words: string[]): boolean {
    return words.some(word => message.includes(word));
  }

  // رد الترحيب
  private getGreetingResponse(): string {
    const greetings = [
      'مرحباً بك! أنا مساعدك الذكي لأكاديمية التدريب. كيف يمكنني مساعدتك اليوم؟',
      'أهلاً وسهلاً! أنا هنا للإجابة على استفساراتك حول الدورات والدبلومات.',
      'مرحباً! أنا مساعد التدريب، اسألني عن أي دورة أو دبلومة.'
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // رد الأسعار
  private getPriceResponse(message: string): string {
    if (message.includes('دبلوم') || message.includes('دبلومات')) {
      let response = 'أسعار الدبلومات:\n\n';
      this.diplomasData.forEach(diploma => {
        response += `• ${diploma.name}: ${diploma.price} ج.م\n`;
      });
      response += '\nللمزيد من التفاصيل عن دبلومة معينة، اذكر اسمها.';
      return response;
    }
    
    if (message.includes('كورس') || message.includes('دورة')) {
      let response = 'أسعار بعض الكورسات:\n\n';
      this.coursesData.slice(0, 5).forEach(course => {
        response += `• ${course.name}: ${course.price} ج.م\n`;
      });
      response += '\nللمزيد من التفاصيل عن كورس معين، اذكر اسمه.';
      return response;
    }
    
    return 'يمكنني مساعدتك بأسعار الدبلومات أو الكورسات. هل تريد معرفة أسعار الدبلومات أم كورس معين؟';
  }

  // رد المدة
  private getDurationResponse(message: string): string {
    if (message.includes('دبلوم') || message.includes('دبلومات')) {
      let response = 'مدة الدبلومات:\n\n';
      this.diplomasData.forEach(diploma => {
        response += `• ${diploma.name}: ${diploma.duration}\n`;
      });
      return response;
    }
    
    return 'يمكنني إخبارك بمدة أي دبلومة أو كورس. اذكر اسم الدبلومة أو الكورس الذي تريد معرفة مدته.';
  }

  // رد الكورسات
  private getCoursesResponse(message: string): string {
    if (message.includes('تحليل بيانات') || message.includes('بيانات')) {
      const dataCourses = this.coursesData.filter(c => c.diploma === 'تحليل البيانات');
      return this.formatCoursesList(dataCourses, 'تحليل البيانات');
    }
    
    if (message.includes('واجهة أمامية') || message.includes('فرونت اند')) {
      const feCourses = this.coursesData.filter(c => c.diploma === 'تطوير الواجهة الأمامية');
      return this.formatCoursesList(feCourses, 'تطوير الواجهة الأمامية');
    }
    
    if (message.includes('تصميم') || message.includes('جرافيك')) {
      const designCourses = this.coursesData.filter(c => c.diploma === 'التصميم الجرافيكي');
      return this.formatCoursesList(designCourses, 'التصميم الجرافيكي');
    }
    
    let response = 'الكورسات المتاحة:\n\n';
    const grouped = this.groupCoursesByDiploma();
    
    Object.keys(grouped).forEach(diploma => {
      response += `📚 ${diploma}:\n`;
      grouped[diploma].forEach((course: CourseInfo) => {
        response += `   • ${course.name} (${course.duration})\n`;
      });
      response += '\n';
    });
    
    response += 'للمزيد من التفاصيل عن كورس معين، اذكر اسمه.';
    return response;
  }

  // رد الدبلومات
  private getDiplomasResponse(message: string): string {
    let response = 'الدبلومات المتاحة:\n\n';
    this.diplomasData.forEach(diploma => {
      response += `🎓 ${diploma.name}\n`;
      response += `   المدة: ${diploma.duration}\n`;
      response += `   السعر: ${diploma.price} ج.م\n`;
      response += `   عدد الكورسات: ${diploma.courses}\n\n`;
    });
    
    response += 'للمزيد من التفاصيل عن دبلومة معينة، اذكر اسمها.';
    return response;
  }

  // رد التسجيل
  private getRegistrationResponse(): string {
    return `📋 طريقة التسجيل:
    
1. اختر الدبلومة أو الكورس الذي تريد التسجيل فيه
2. اضغط على زر "التسجيل" في صفحة الكورس
3. املأ بياناتك في نموذج Google Form
4. سيتواصل معك فريقنا خلال 24 ساعة

للبدء، اختر دبلومة أو كورس من القائمة أعلاه.`;
  }

  // رد التواصل
  private getContactResponse(): string {
    return `📞 معلومات التواصل:
    
• الهاتف: 0100-000-0000
• البريد الإلكتروني: training@example.com
• العنوان: المنيا - مصر
• ساعات العمل: 9 صباحاً - 5 مساءً (ماعدا الجمعة)

يمكنك أيضاً زيارة صفحة "اتصل بنا" في الموقع.`;
  }

  // رد المساعدة
  private getHelpResponse(): string {
    return `🆘 كيف يمكنني مساعدتك؟
    
يمكنني الإجابة عن:
• أسعار الدبلومات والكورسات
• مدة الدورات التدريبية
• محتوى الكورسات
• طريقة التسجيل
• معلومات التواصل

اسألني عن أي شيء يتعلق بالتدريب! مثال:
• "ما هي دبلومة تحليل البيانات؟"
• "كم سعر كورس Angular؟"
• "كيف أسجل في دورة Photoshop؟"`;
  }

  // رد افتراضي
  private getDefaultResponse(): string {
    const responses = [
      'عذراً، لم أفهم سؤالك. يمكنني مساعدتك في معلومات عن الدورات والدبلومات.',
      'هل يمكنك إعادة صياغة سؤالك؟ أنا متخصص في الإجابة عن استفسارات التدريب.',
      'اسألني عن الدبلومات، الكورسات، الأسعار، أو طريقة التسجيل.',
      'هل تريد معرفة شيء عن دوراتنا التدريبية؟'
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // تنسيق معلومات الكورس
  private formatCourseInfo(course: CourseInfo): string {
    return `📘 ${course.name}
    
• الدبلومة: ${course.diploma}
• المدة: ${course.duration}
• السعر: ${course.price} ج.م
• الوصف: ${course.description}

للحصول على مزيد من التفاصيل أو التسجيل، زر صفحة الكورس.`;
  }

  // تنسيق معلومات الدبلومة
  private formatDiplomaInfo(diploma: any): string {
    const courses = this.coursesData.filter(c => c.diploma === diploma.name);
    
    let response = `🎓 ${diploma.name}\n\n`;
    response += `• المدة: ${diploma.duration}\n`;
    response += `• السعر الإجمالي: ${diploma.price} ج.م\n`;
    response += `• عدد الكورسات: ${diploma.courses}\n\n`;
    response += `📚 الكورسات المتضمنة:\n`;
    
    courses.forEach(course => {
      response += `   • ${course.name} (${course.duration})\n`;
    });
    
    response += `\nللتفاصيل أو التسجيل، زر صفحة الدبلومة.`;
    return response;
  }

  // تنسيق قائمة الكورسات
  private formatCoursesList(courses: CourseInfo[], title: string): string {
    let response = `📚 ${title}:\n\n`;
    courses.forEach(course => {
      response += `• ${course.name}\n`;
      response += `  المدة: ${course.duration}\n`;
      response += `  السعر: ${course.price} ج.م\n\n`;
    });
    return response;
  }

  // تجميع الكورسات حسب الدبلومة
  private groupCoursesByDiploma(): { [key: string]: CourseInfo[] } {
    const grouped: { [key: string]: CourseInfo[] } = {};
    
    this.coursesData.forEach(course => {
      if (!grouped[course.diploma]) {
        grouped[course.diploma] = [];
      }
      grouped[course.diploma].push(course);
    });
    
    return grouped;
  }

  // الحصول على الاقتراحات التلقائية
  getSuggestions(): string[] {
    return [
      'ما هي دبلوماتكم؟',
      'كم سعر دبلومة تحليل البيانات؟',
      'كيف أسجل في كورس؟',
      'ما هي كورسات التصميم؟',
      'مدة دبلومة Full Stack .NET'
    ];
  }
}