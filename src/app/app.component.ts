import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ChatbotComponent } from '../app/components/chatbot/chatbot.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, ChatbotComponent],
  template: `
   <nav class="navbar">
            <div class="nav-logos">
                <img src="path/to/logo1.png" alt="اللوجو الأول" class="logo">
                <img src="path/to/logo2.png" alt="اللوجو الثاني" class="logo">
                <span class="center-name">إعداد كوادر مجمع الذكاء المكاني</span>
            </div>
            <ul class="nav-links">
                <li><a href="#">الرئيسية</a></li>
                <li><a href="#">الكورسات</a></li>
               
             
            </ul>
            <div class="nav-utility">
               
                <button class="search-btn"><i class="fas fa-search"></i></button>
            </div>
        </nav>
    
    <router-outlet></router-outlet>
    
    <!-- إضافة الشات بوت -->
    <app-chatbot></app-chatbot>
    
    <!-- Footer Section -->
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-grid">
                <!-- About Section -->
                <div class="footer-section">
                    <h3 class="footer-title">عن المركز</h3>
                    <p class="footer-text">مركز تدريب متخصص في تطوير كوادر محترفة في مجال التقنيات الحديثة والذكاء المكاني.</p>
                    <div class="footer-social">
                        <a href="#" class="social-link" aria-label="فيسبوك"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="social-link" aria-label="تويتر"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="social-link" aria-label="لينكدإن"><i class="fab fa-linkedin-in"></i></a>
                        <a href="#" class="social-link" aria-label="انستجرام"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>

                <!-- Quick Links -->
                <div class="footer-section">
                    <h3 class="footer-title">روابط سريعة</h3>
                    <ul class="footer-links">
                        <li><a href="#diplomas">الدبلومات</a></li>
                        <li><a href="#courses">الكورسات</a></li>
                        <li><a href="#about">عن البرنامج</a></li>
                        <li><a href="#contact">اتصل بنا</a></li>
                        <li><a href="#faq">الأسئلة الشائعة</a></li>
                    </ul>
                </div>

                <!-- Programs -->
                <div class="footer-section">
                    <h3 class="footer-title">البرامج التدريبية</h3>
                    <ul class="footer-links">
                        <li><a href="#gis">نظم المعلومات الجغرافية</a></li>
                        <li><a href="#data">تحليل البيانات</a></li>
                        <li><a href="#web">تطوير الويب</a></li>
                        <li><a href="#ai">الذكاء الاصطناعي</a></li>
                        <li><a href="#mobile">تطوير التطبيقات</a></li>
                    </ul>
                </div>

                <!-- Contact Info -->
                <div class="footer-section">
                    <h3 class="footer-title">تواصل معنا</h3>
                    <div class="contact-info">
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>الرياض، المملكة العربية السعودية</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-phone"></i>
                            <a href="tel:+966501234567">+966 50 123 4567</a>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-envelope"></i>
                            <a href="mailto:info@training.com">info@training.com</a>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <span>السبت - الخميس: 9:00 - 17:00</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer Bottom -->
            <div class="footer-bottom">
                <div class="footer-divider"></div>
                <div class="footer-bottom-content">
                    <p class="copyright">&copy; 2024 مركز التدريب المتقدم. جميع الحقوق محفوظة.</p>
                    <div class="footer-legal">
                        <a href="#privacy">سياسة الخصوصية</a>
                        <span class="divider">|</span>
                        <a href="#terms">الشروط والأحكام</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'training-courses-landing';
}