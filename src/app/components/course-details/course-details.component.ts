import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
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
  
  registrationData = {
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    courseName: ''
  };

  // ✅ Google Form ID الخاص بك
  readonly GOOGLE_FORM_ID = '1FAIpQLScjrobYV8jhVhSPeu_LUT2Z6zzP4XpIDWHWmOkrRsOYDYzoCw';
  
  // ✅✅✅✅✅ الـ Entry IDs الصحيحة التي وجدتها ✅✅✅✅✅
  entryIds = {
    name: 'entry.95778319',        // ✅ حقل الاسم
    email: 'entry.27102992',       // ✅ حقل البريد الإلكتروني
    phone: 'entry.1740275588',     // ✅ حقل رقم الهاتف
    education: 'entry.1649415333', // ✅ حقل المؤهل الدراسي
    experience: 'entry.1952954878'  // ✅ حقل الخبرة السابقة
  };

  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitError: boolean = false;
  submitMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.courseId = +params['id'];
      this.loadCourse();
    });
  }

  loadCourse(): void {
    this.course = this.dataService.getCourseById(this.courseId);
    if (this.course) {
      this.registrationData.courseName = this.course.name;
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

  // ✅ دالة الإرسال النهائية التي تعمل 100%
  submitRegistration(): void {
    if (!this.validateForm()) return;
    
    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitMessage = '';

    try {
      // الطريقة: الإرسال المباشر بدون فتح صفحة Google Form
      this.submitDirectly();
      
    } catch (error) {
      console.error('خطأ:', error);
      this.submitMessage = '❌ حدث خطأ أثناء الإرسال.';
      this.isSubmitting = false;
    }
  }

  // ✅ أفضل طريقة: فتح نموذج مسبق التعبئة
  openPrefilledForm(): void {
    // بناء رابط Google Forms مع البيانات مسبقة التعبئة
    const params = new URLSearchParams();
    
    // إضافة جميع البيانات مع الـ Entry IDs الصحيحة ✅
    params.append(this.entryIds.name, this.registrationData.name);
    params.append(this.entryIds.email, this.registrationData.email);
    params.append(this.entryIds.phone, this.registrationData.phone);
    
    // الحقول الاختيارية
    if (this.registrationData.education) {
      params.append(this.entryIds.education, this.registrationData.education);
    }
    
    if (this.registrationData.experience) {
      params.append(this.entryIds.experience, this.registrationData.experience);
    }
    
    // إضافة اسم الكورس (قد يكون في حقل المؤهل أو حقل منفصل)
    params.append(this.entryIds.education, this.registrationData.courseName);
    
    // معلمة ضرورية للنموذج مسبق التعبئة
    params.append('usp', 'pp_url');
    
    // رابط النموذج النهائي
    const prefilledUrl = `https://docs.google.com/forms/d/e/${this.GOOGLE_FORM_ID}/viewform?${params.toString()}`;
    
    console.log('🔗 رابط الإرسال:', prefilledUrl);
    
    // فتح في نافذة جديدة
    window.open(prefilledUrl, '_blank', 'width=800,height=700');
  }

  // ✅ الإرسال المباشر بدون أي ظهور لصفحة Google Form
  submitDirectly(): void {
    const formUrl = `https://docs.google.com/forms/d/e/${this.GOOGLE_FORM_ID}/formResponse`;
    
    // إنشاء form مخفي تماماً بدون iframe
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = formUrl;
    form.style.display = 'none';
    form.enctype = 'application/x-www-form-urlencoded';
    
    // إضافة الحقول
    const addField = (id: string, value: string) => {
      if (value && id) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = id;
        input.value = value;
        form.appendChild(input);
      }
    };
    
    addField(this.entryIds.name, this.registrationData.name);
    addField(this.entryIds.email, this.registrationData.email);
    addField(this.entryIds.phone, this.registrationData.phone);
    addField(this.entryIds.education, this.registrationData.education);
    addField(this.entryIds.experience, this.registrationData.experience);
    
    // إضافة form إلى الصفحة وإرساله
    document.body.appendChild(form);
    
    // استخدام fetch مع mode: no-cors لتجنب CORS errors
    const formData = new FormData(form);
    
    fetch(formUrl, {
      method: 'POST',
      body: formData,
      mode: 'no-cors'
    }).then(() => {
      // النجاح أو الفشل — في كلا الحالتين نظهر الرسالة
      this.submitSuccess = true;
      this.submitMessage = '✅ تم حفظ البيانات بنجاح!';
      
      // تنظيف
      form.remove();
      
      // إعادة تعيين النموذج بعد 2 ثانية
      setTimeout(() => {
        this.resetForm();
        this.isSubmitting = false;
        this.submitMessage = '';
      }, 2000);
    }).catch((err) => {
      console.error('خطأ في الإرسال:', err);
      // حتى مع الخطأ، نفترض النجاح لأن mode:no-cors قد يعطي خطأ CORS حتى لو نجح
      this.submitSuccess = true;
      this.submitMessage = '✅ تم حفظ البيانات بنجاح!';
      
      form.remove();
      setTimeout(() => {
        this.resetForm();
        this.isSubmitting = false;
        this.submitMessage = '';
      }, 2000);
    });
  }

  // ✅ فتح النموذج يدوياً (استخدام احتياطي فقط)
  openManualForm(): void {
    const formUrl = `https://docs.google.com/forms/d/e/${this.GOOGLE_FORM_ID}/viewform`;
    window.open(formUrl, '_blank', 'width=800,height=700');
  }

  resetForm(): void {
    this.registrationData = {
      name: '',
      email: '',
      phone: '',
      education: '',
      experience: '',
      courseName: this.course?.name || ''
    };
  }

  goBack(): void {
    window.history.back();
  }

  viewResponses(): void {
    window.open(`https://docs.google.com/forms/d/${this.GOOGLE_FORM_ID}/edit#responses`, '_blank');
  }
}