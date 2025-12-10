import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService, Message } from '../../services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  
  messages: Message[] = [];
  userInput: string = '';
  isOpen: boolean = false;
  isLoading: boolean = false;
  suggestions: string[] = [];
  
  constructor(private chatbotService: ChatbotService) { }
  
  ngOnInit(): void {
    this.addBotMessage('مرحباً! أنا مساعدك الذكي لأكاديمية التدريب. اسألني عن الدبلومات، الكورسات، الأسعار، أو أي استفسار آخر!');
    this.suggestions = this.chatbotService.getSuggestions();
  }
  
  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }
  
  addUserMessage(text: string): void {
    if (!text.trim()) return;
    
    this.messages.push({
      text: text,
      sender: 'user',
      timestamp: new Date()
    });
    
    this.userInput = '';
    this.isLoading = true;
    
    setTimeout(() => {
      this.getBotResponse(text);
    }, 500);
  }
  
  getBotResponse(userMessage: string): void {
    const response = this.chatbotService.getResponse(userMessage);
    this.addBotMessage(response);
    this.isLoading = false;
  }
  
  addBotMessage(text: string): void {
    this.messages.push({
      text: text,
      sender: 'bot',
      timestamp: new Date()
    });
  }
  
  useSuggestion(suggestion: string): void {
    this.userInput = suggestion;
  }
  
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.addUserMessage(this.userInput);
    }
  }
  
  toggleChat(): void {
    this.isOpen = !this.isOpen;
  }
  
  private scrollToBottom(): void {
    try {
      this.messagesContainer.nativeElement.scrollTop = 
        this.messagesContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }
  
  clearChat(): void {
    this.messages = [];
    this.addBotMessage('مرحباً من جديد! كيف يمكنني مساعدتك اليوم؟');
  }
  
  copyText(text: string): void {
    navigator.clipboard.writeText(text);
  }
}