import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Chatbot() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(t('chat.welcome'));
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const getResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('qui') || lowerMessage.includes('who') || lowerMessage.includes('من')) {
      return language === 'fr'
        ? 'Je suis Marouane Hajjouj, développeur Full-stack et étudiant en génie informatique à Agadir.'
        : language === 'en'
        ? 'I am Marouane Hajjouj, a Full-stack developer and computer engineering student in Agadir.'
        : 'أنا مروان حجوج، مطور Full-stack وطالب هندسة الحاسوب في أكادير.';
    }

    if (
      lowerMessage.includes('experience') ||
      lowerMessage.includes('expérience') ||
      lowerMessage.includes('خبرة') ||
      lowerMessage.includes('travail') ||
      lowerMessage.includes('work')
    ) {
      return language === 'fr'
        ? "J'ai travaillé comme développeur Full-stack chez VIRALWAVE d'avril à mai 2024."
        : language === 'en'
        ? 'I worked as a Full-stack developer at VIRALWAVE from April to May 2024.'
        : 'عملت كمطور Full-stack في VIRALWAVE من أبريل إلى مايو 2024.';
    }

    if (
      lowerMessage.includes('skill') ||
      lowerMessage.includes('compétence') ||
      lowerMessage.includes('مهارة') ||
      lowerMessage.includes('technology')
    ) {
      return language === 'fr'
        ? 'Mes compétences incluent React, Laravel, Angular, Java et les API REST.'
        : language === 'en'
        ? 'My skills include React, Laravel, Angular, Java and REST APIs.'
        : 'مهاراتي تشمل React و Laravel و Angular و Java و REST APIs.';
    }

    if (
      lowerMessage.includes('education') ||
      lowerMessage.includes('étude') ||
      lowerMessage.includes('تعليم') ||
      lowerMessage.includes('université')
    ) {
      return language === 'fr'
        ? "Je suis étudiant en génie informatique à l'Université Internationale d'Agadir."
        : language === 'en'
        ? 'I am a computer engineering student at the International University of Agadir.'
        : 'أنا طالب هندسة الحاسوب في الجامعة الدولية بأكادير.';
    }

    if (
      lowerMessage.includes('contact') ||
      lowerMessage.includes('available') ||
      lowerMessage.includes('email') ||
      lowerMessage.includes('phone') ||
      lowerMessage.includes('متاح')
    ) {
      return language === 'fr'
        ? 'Vous pouvez me contacter à Marouanehajjouj530@gmail.com.'
        : language === 'en'
        ? 'You can contact me at Marouanehajjouj530@gmail.com.'
        : 'يمكنك الاتصال بي عبر البريد الإلكتروني: Marouanehajjouj530@gmail.com';
    }

    return language === 'fr'
      ? 'Merci ! Posez-moi une question sur mon expérience, mes compétences ou ma formation.'
      : language === 'en'
      ? 'Thanks! Ask me about my experience, skills, or education.'
      : 'شكرا! اسألني عن خبرتي أو مهاراتي أو تعليمي.';
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const response = getResponse(inputValue);
      addBotMessage(response);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 h-14 w-14 rounded-full bg-[#86C232] hover:bg-[#61892F] shadow-lg z-50 p-0 md:bottom-6 md:right-6"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {isOpen && (
        <Card
          className="fixed bottom-0 left-0 w-full h-full md:bottom-6 md:right-6 md:left-auto md:w-96 md:h-[500px] bg-[#474B4F] border-[#6B6E70] shadow-2xl z-50 flex flex-col rounded-none md:rounded-lg"
        >
          <CardHeader className="bg-[#86C232] text-white rounded-none md:rounded-t-lg">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{t('chat.title')}</CardTitle>
              <Button
                onClick={() => setIsOpen(false)}
                variant="ghost"
                size="icon"
                className="text-white hover:bg-[#61892F]"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 p-4 flex flex-col">
            <ScrollArea className="flex-1 pr-2 md:pr-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 text-sm ${
                        message.sender === 'user'
                          ? 'bg-[#86C232] text-white'
                          : 'bg-[#222629] text-gray-300'
                      }`}
                    >
                      <p>{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="flex gap-2 mt-4">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('chat.placeholder')}
                className="flex-1 bg-[#222629] border-[#6B6E70] text-white placeholder:text-gray-500"
              />
              <Button
                onClick={handleSend}
                className="bg-[#86C232] hover:bg-[#61892F]"
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
