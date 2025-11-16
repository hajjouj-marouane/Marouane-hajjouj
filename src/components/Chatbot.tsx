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

    // Profile questions
    if (
      lowerMessage.includes('qui') ||
      lowerMessage.includes('who') ||
      lowerMessage.includes('من')
    ) {
      return language === 'fr'
        ? 'Je suis Marouane Hajjouj, développeur Full-stack et étudiant en génie informatique à Agadir. Je suis passionné par la création d\'applications web robustes et scalables.'
        : language === 'en'
        ? 'I am Marouane Hajjouj, a Full-stack developer and computer engineering student in Agadir. I am passionate about creating robust and scalable web applications.'
        : 'أنا مروان حجوج، مطور Full-stack وطالب هندسة الحاسوب في أكادير. أنا شغوف بإنشاء تطبيقات ويب قوية وقابلة للتطوير.';
    }

    // Experience questions
    if (
      lowerMessage.includes('expérience') ||
      lowerMessage.includes('experience') ||
      lowerMessage.includes('خبرة') ||
      lowerMessage.includes('travail') ||
      lowerMessage.includes('work')
    ) {
      return language === 'fr'
        ? 'J\'ai travaillé comme développeur Full-stack chez VIRALWAVE d\'avril à mai 2024, où j\'ai contribué à une plateforme d\'orientation étudiante. J\'ai de l\'expérience avec React, Laravel, Angular et Java.'
        : language === 'en'
        ? 'I worked as a Full-stack developer at VIRALWAVE from April to May 2024, where I contributed to a student orientation platform. I have experience with React, Laravel, Angular, and Java.'
        : 'عملت كمطور Full-stack في VIRALWAVE من أبريل إلى مايو 2024، حيث ساهمت في منصة توجيه الطلاب. لدي خبرة في React و Laravel و Angular و Java.';
    }

    // Skills questions
    if (
      lowerMessage.includes('compétence') ||
      lowerMessage.includes('skill') ||
      lowerMessage.includes('مهارة') ||
      lowerMessage.includes('technologie') ||
      lowerMessage.includes('technology')
    ) {
      return language === 'fr'
        ? 'Mes compétences principales incluent React, Laravel, Angular, Java, les API RESTful, l\'architecture MVC, et les réseaux informatiques. Je suis également certifié Cisco dans plusieurs domaines.'
        : language === 'en'
        ? 'My main skills include React, Laravel, Angular, Java, RESTful APIs, MVC architecture, and computer networking. I am also Cisco certified in several areas.'
        : 'مهاراتي الرئيسية تشمل React و Laravel و Angular و Java و RESTful APIs وبنية MVC والشبكات الحاسوبية. أنا أيضًا حاصل على شهادات Cisco في عدة مجالات.';
    }

    // Education questions
    if (
      lowerMessage.includes('étude') ||
      lowerMessage.includes('education') ||
      lowerMessage.includes('تعليم') ||
      lowerMessage.includes('université') ||
      lowerMessage.includes('university')
    ) {
      return language === 'fr'
        ? 'Je suis actuellement étudiant en génie informatique à l\'Université Internationale d\'Agadir (2024-2027). J\'ai également un diplôme de technicien spécialisé en développement web Full Stack.'
        : language === 'en'
        ? 'I am currently a computer engineering student at the International University of Agadir (2024-2027). I also have a specialized technician diploma in Full Stack web development.'
        : 'أنا حاليًا طالب هندسة الحاسوب في الجامعة الدولية بأكادير (2024-2027). لدي أيضًا دبلوم تقني متخصص في تطوير الويب Full Stack.';
    }

    // Contact/Availability questions
    if (
      lowerMessage.includes('contact') ||
      lowerMessage.includes('disponible') ||
      lowerMessage.includes('available') ||
      lowerMessage.includes('متاح') ||
      lowerMessage.includes('email') ||
      lowerMessage.includes('téléphone') ||
      lowerMessage.includes('phone')
    ) {
      return language === 'fr'
        ? 'Vous pouvez me contacter par email à Marouanehajjouj530@gmail.com ou par téléphone au +212 605006993. Je suis basé à Agadir, Maroc.'
        : language === 'en'
        ? 'You can contact me by email at Marouanehajjouj530@gmail.com or by phone at +212 605006993. I am based in Agadir, Morocco.'
        : 'يمكنك الاتصال بي عبر البريد الإلكتروني على Marouanehajjouj530@gmail.com أو عبر الهاتف على +212 605006993. أنا مقيم في أكادير، المغرب.';
    }

    // Default response
    return language === 'fr'
      ? 'Merci pour votre question! Je peux vous parler de mon expérience, mes compétences, mon éducation ou comment me contacter. N\'hésitez pas à me poser des questions spécifiques!'
      : language === 'en'
      ? 'Thank you for your question! I can tell you about my experience, skills, education, or how to contact me. Feel free to ask specific questions!'
      : 'شكرا لسؤالك! يمكنني أن أخبرك عن خبرتي ومهاراتي وتعليمي أو كيفية الاتصال بي. لا تتردد في طرح أسئلة محددة!';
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
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#86C232] hover:bg-[#61892F] shadow-lg z-50 p-0"
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] bg-[#474B4F] border-[#6B6E70] shadow-2xl z-50 flex flex-col">
          <CardHeader className="bg-[#86C232] text-white rounded-t-lg">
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
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.sender === 'user'
                          ? 'bg-[#86C232] text-white'
                          : 'bg-[#222629] text-gray-300'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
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