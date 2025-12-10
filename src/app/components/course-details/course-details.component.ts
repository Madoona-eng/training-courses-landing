import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService, Course } from '../../services/data.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent implements OnInit {
  courseId: number = 0;
  course: Course | undefined;
  showRegistrationForm: boolean = false;
  
  // بيانات التسجيل مع إضافة الرقم القومي
  registrationData = {
    name: '',
    email: '',
    phone: '',
    nationalId: '', // ✅ حقل الرقم القومي
    education: '',
    experience: '',
    courseName: ''
  };

  // ✅ Google Form ID الجديد من رابطك
  readonly GOOGLE_FORM_ID = '1FAIpQLSfFR5YOV9fptPDkkFYaU93QizUc48vz3GkB8uyxLZAc2VxA9Q';
  
  // ✅✅✅✅✅ الـ Entry IDs الجديدة من رابطك ✅✅✅✅✅
  entryIds = {
    name: 'entry.2027076499',     // ✅ حقل الاسم
    email: 'entry.1231130342',    // ✅ حقل البريد الإلكتروني
    phone: 'entry.1717665784',    // ✅ حقل رقم الهاتف
    nationalId: 'entry.1336879976', // ✅ حقل الرقم القومي
    education: 'entry.239129354', // ✅ حقل المؤهل الدراسي
    experience: 'entry.839506295', // ✅ حقل الخبرة السابقة
    course: 'entry.951500070'     // ✅ حقل الكورس (منفصل)
  };

  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.courseId = +params['id'];
      this.loadCourse();
      
      // استخراج اسم الكورس من الـ URL إذا كان موجوداً
      this.extractCourseNameFromUrl();
    });

    // محاولة تحميل الـ Entry IDs من localStorage
    this.loadEntryIdsFromStorage();

    // إزالة أي إذاrames أو محتوى خارجي سابق قد يعرض صفحة Google Forms
    setTimeout(() => this.cleanupExternalForms(), 50);
  }

  loadCourse(): void {
    this.course = this.dataService.getCourseById(this.courseId);
    if (this.course) {
      this.registrationData.courseName = this.course.name;
    }
  }

  // استخراج اسم الكورس من الـ URL
  extractCourseNameFromUrl(): void {
    // الطريقة 1: من query parameters
    this.route.queryParams.subscribe(params => {
      if (params['course']) {
        this.registrationData.courseName = decodeURIComponent(params['course']);
      }
    });

    // الطريقة 2: من الـ URL مباشرة
    const url = this.router.url;
    const courseNameMatch = url.match(/course=([^&]+)/);
    if (courseNameMatch) {
      this.registrationData.courseName = decodeURIComponent(courseNameMatch[1]);
    }

    // الطريقة 3: من الـ path إذا كان الاسم موجوداً فيه
    const pathSegments = url.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    if (lastSegment && isNaN(Number(lastSegment))) {
      // إذا لم يكن رقم (أي ID)، قد يكون اسم الكورس
      const potentialName = lastSegment.replace(/-/g, ' ');
      if (potentialName.length > 3 && !potentialName.includes('?')) {
        this.registrationData.courseName = potentialName;
      }
    }
  }

  toggleRegistrationForm(): void {
    this.showRegistrationForm = !this.showRegistrationForm;
    this.submitSuccess = false;
    this.submitMessage = '';
  }

  validateForm(): boolean {
    const errors = [];
    
    if (!this.registrationData.name.trim()) errors.push('الاسم مطلوب');
    if (!this.registrationData.email.trim()) errors.push('البريد الإلكتروني مطلوب');
    if (!this.isValidEmail(this.registrationData.email)) errors.push('البريد الإلكتروني غير صحيح');
    if (!this.registrationData.phone.trim()) errors.push('رقم الهاتف مطلوب');
    if (!this.registrationData.nationalId.trim()) errors.push('الرقم القومي مطلوب');
    if (!this.isValidNationalId(this.registrationData.nationalId)) errors.push('الرقم القومي يجب أن يكون 14 رقم');
    if (!this.registrationData.education.trim()) errors.push('المؤهل الدراسي مطلوب');
    
    if (errors.length > 0) {
      alert(errors.join('\n'));
      return false;
    }
    
    return true;
  }

  isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  isValidNationalId(nationalId: string): boolean {
    const regex = /^\d{14}$/;
    return regex.test(nationalId);
  }

  submitRegistration(): void {
    if (!this.validateForm()) return;
    
    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitMessage = '';

    this.submitDirectly();
  }

  // ✅ الإرسال المباشر - الطريقة الأمثل
 // ✅ Use a hidden form for reliable submission
// ✅ الإرسال المباشر بدون الانتقال إلى Google Forms
private submitDirectly(): void {
  const formUrl = `https://docs.google.com/forms/d/e/${this.GOOGLE_FORM_ID}/formResponse`;
  
  // إنشاء FormData لإرسال البيانات
  const formData = new FormData();
  
  // إضافة البيانات إلى FormData
  formData.append(this.entryIds.name, this.registrationData.name);
  formData.append(this.entryIds.email, this.registrationData.email);
  formData.append(this.entryIds.phone, this.registrationData.phone);
  formData.append(this.entryIds.nationalId, this.registrationData.nationalId);
  formData.append(this.entryIds.education, this.registrationData.education);
  formData.append(this.entryIds.experience, this.registrationData.experience);
  formData.append(this.entryIds.course, this.registrationData.courseName);
  
  console.log('🚀 إرسال البيانات إلى Google Forms...');
  
  // استخدام fetch لإرسال البيانات بدون الانتقال
  fetch(formUrl, {
    method: 'POST',
    mode: 'no-cors', // مهم: لتجنب مشاكل CORS
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(formData as any).toString()
  })
  .then(() => {
    console.log('✅ تم إرسال البيانات بنجاح');
    this.handleSubmissionSuccess();
  })
  .catch((error) => {
    console.error('❌ خطأ في الإرسال:', error);
    this.handleSubmissionError();
  });
}

handleSubmissionError(): void {
  this.isSubmitting = false;
  this.submitSuccess = false;
  this.submitMessage = '❌ حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.';
  // لا نحاول إعادة التوجيه أو إرسال النموذج في iframe تلقائياً.
  // هذا يمنع تحميل صفحة تأكيد Google Forms داخل التطبيق.
  // المستخدم يمكنه المحاولة يدوياً عبر زر الاختبار أو إعادة الإرسال.
}

// ✅ طريقة بديلة باستخدام iframe مخفي
private submitAlternative(): void {
  // Disabled fallback submission to prevent any possibility of loading
  // the Google Forms page inside the app. Submissions are handled via
  // `submitDirectly()` using `fetch()` which does not navigate.
  console.log('submitAlternative() called but disabled to avoid loading external form.');
  this.submitMessage = '🔒 طريقة الإرسال البديلة معطلة. يتم التعامل مع التسجيل داخل الموقع فقط.';
}

handleSubmissionSuccess(): void {
  this.isSubmitting = false;
  this.submitSuccess = true;
  this.submitMessage = '✅ تم إرسال طلب التسجيل بنجاح! سيتم التواصل معك قريباً.';
  
    // تنظيف أي محتوى خارجي قد يظهر (مثل صفحة تأكيد Google Forms)
    this.cleanupExternalForms();

  // إعادة تعيين النموذج بعد 3 ثواني
  setTimeout(() => {
    this.resetForm();
    this.showRegistrationForm = false;
  }, 3000);
  
  // عرض رسالة نجاح
  setTimeout(() => {
    alert('✅ تم تسجيل بياناتك بنجاح!\n\nسنقوم بالتواصل معك خلال 24 ساعة.');
  }, 500);
}
  // ✅ اختبار الإرسال
  testSubmission(): void {
    this.registrationData = {
      name: 'أحمد محمد علي',
      email: 'test@example.com',
      phone: '01234567890',
      nationalId: '12345678901234',
      education: 'بكالوريوس',
      experience: 'خبرة في البرمجة لمدة سنتين',
      courseName: this.course?.name || this.registrationData.courseName || 'كورس البرمجة'
    };
    
    console.log('🧪 بدء اختبار الإرسال إلى الفورم الجديد...');
    console.log('📋 الـ Entry IDs المستخدمة:', this.entryIds);
    this.submitRegistration();
  }

  // إزالة أي إطارات/عناصر خارجية تحمل صفحات Google Forms أو رسائل التأكيد
  private cleanupExternalForms(): void {
    try {
      // إزالة أي iframe أو embed يقوم بتحميل Google Forms
      const frames = Array.from(document.querySelectorAll('iframe, embed, object')) as HTMLElement[];
      frames.forEach(f => {
        const src = (f as HTMLIFrameElement).src || (f as HTMLObjectElement).data || '';
        if (src && src.includes('docs.google.com/forms')) {
          console.log('Removing external form iframe:', src);
          f.remove();
        }
      });

      // إزالة أي عناصر تحتوي على نص تأكيد الردود الشائع من Google Forms
      // Some TS environments/types may not accept the third parameter; use two-arg overload.
      const walker = (document as any).createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
      const toRemove: Element[] = [];
      while (walker.nextNode()) {
        const el = walker.currentNode as Element;
        const text = (el.textContent || '').trim();
        if (text.includes('لقد تم تسجيل ردك') || text.includes('إرسال رد آخر')) {
          toRemove.push(el);
        }
      }
      toRemove.forEach(el => {
        console.log('Removing external confirmation element:', el);
        el.remove();
      });
    } catch (e) {
      console.error('Error cleaning up external forms:', e);
    }
  }

  // ✅ طريقة بديلة: فتح نموذج مسبق التعبئة
  openPrefilledForm(): void {
    // Disabled: do not open external Google Forms from the app.
    console.log('openPrefilledForm() called but disabled to prevent external redirect.');
    this.submitMessage = '🔒 تم تعطيل فتح النماذج الخارجية داخل الموقع.';
  }

  // ✅ تحميل الـ Entry IDs من localStorage
  loadEntryIdsFromStorage(): void {
    const savedEntryIds = localStorage.getItem('google_form_entry_ids');
    if (savedEntryIds) {
      try {
        const parsedIds = JSON.parse(savedEntryIds);
        this.entryIds = { ...this.entryIds, ...parsedIds };
        console.log('✅ تم تحميل الـ Entry IDs من localStorage');
      } catch (e) {
        console.error('❌ خطأ في تحميل الـ Entry IDs:', e);
      }
    }
  }

  // ✅ حفظ الـ Entry IDs الحالية
  saveCurrentEntryIds(): void {
    localStorage.setItem('google_form_entry_ids', JSON.stringify(this.entryIds));
    alert('✅ تم حفظ الـ Entry IDs الحالية!');
  }

  // ✅ عرض الـ Entry IDs الحالية
  showCurrentEntryIds(): void {
    const message = `
      🎯 **الـ Entry IDs المستخدمة:**
      
      ✅ الاسم: ${this.entryIds.name}
      ✅ البريد: ${this.entryIds.email}
      ✅ الهاتف: ${this.entryIds.phone}
      ✅ الرقم القومي: ${this.entryIds.nationalId}
      ✅ المؤهل: ${this.entryIds.education}
      ✅ الخبرة: ${this.entryIds.experience}
      ✅ الكورس: ${this.entryIds.course}
      
      ✅ جاهز للإرسال إلى الفورم الجديد!
    `;
    
    alert(message);
  }

  // ✅ تحديث الـ Entry ID لحقل معين
  updateEntryId(field: keyof typeof this.entryIds): void {
    const currentValue = this.entryIds[field];
    const newValue = prompt(
      `أدخل الـ Entry ID الجديد لحقل "${field}":`,
      currentValue
    );
    
    if (newValue && newValue.startsWith('entry.')) {
      this.entryIds[field] = newValue;
      this.saveCurrentEntryIds();
      alert(`✅ تم تحديث الـ Entry ID لحقل ${field} إلى: ${newValue}`);
    } else if (newValue) {
      alert('❌ يجب أن يبدأ الـ Entry ID بـ entry.');
    }
  }

  resetForm(): void {
    this.registrationData = {
      name: '',
      email: '',
      phone: '',
      nationalId: '',
      education: '',
      experience: '',
      courseName: this.course?.name || this.registrationData.courseName || ''
    };
  }

  goBack(): void {
    window.history.back();
  }

  viewResponses(): void {
    // Disabled: prevent opening Google Forms responses view
    console.log('viewResponses() called but disabled to prevent external redirect.');
    this.submitMessage = '🔒 عرض الردود معطل داخل الموقع.';
  }

  // ✅ فتح الفورم مباشرة للتحقق
  openFormDirectly(): void {
    // Disabled: do not open the Google Form directly from the app
    console.log('openFormDirectly() called but disabled to prevent external redirect.');
    this.submitMessage = '🔒 فتح الفورم الخارجي معطل. سيتم التعامل مع التسجيل داخل الموقع فقط.';
  }

  // ✅ توليد رابط مسبق التعبئة للاختبار
  generateTestLink(): void {
    // Only run the test submission; do NOT open external prefilled form.
    this.testSubmission();
  }
}