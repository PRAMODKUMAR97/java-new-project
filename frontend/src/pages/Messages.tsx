import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Send } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(0);
  const [messageText, setMessageText] = useState("");

  const conversations = [
    {
      id: 1,
      name: "Prof. Ravishankar",
      role: "Data Structures and algorithms",
      lastMessage: "Your CIE 2 results have been uploaded",
      time: "10:30 AM",
      unread: 2,
      avatar: "RS"
    },
    {
      id: 2,
      name: "Prof. Kavitha",
      role: "Operating System",
      lastMessage: "Assignment deadline extended to Friday",
      time: "Yesterday",
      unread: 0,
      avatar: "K"
    },
    {
      id: 3,
      name: "Prof. Chatura",
      role: "Java with OOPs",
      lastMessage: "Please submit your project report",
      time: "2 days ago",
      unread: 1,
      avatar: "C"
    },
  ];

  const messages = [
    {
      sender: "Prof Ravishankar",
      text: "Hello Pramod kumar, I've uploaded the CIE 2 results for Data Structures.",
      time: "10:15 AM",
      isOwn: false
    },
    {
      sender: "You",
      text: "Thank you, sir! I'll check them right away.",
      time: "10:20 AM",
      isOwn: true
    },
    {
      sender: "Prof. Ravishankar",
      text: "Your CIE 2 results have been uploaded. Great work on the Trees and Graphs section!",
      time: "10:30 AM",
      isOwn: false
    },
    {
      sender: "You",
      text: "I really appreciate your feedback   sir! Could you suggest some additional resources for the Hashing topic?",
      time: "10:35 AM",
      isOwn: true
    },
  ];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log("Sending message:", messageText);
      setMessageText("");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Messages</h2>
        <p className="text-muted-foreground">Communicate with your faculty</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
        <Card className="lg:col-span-1 shadow-md">
          <CardContent className="p-4 h-full flex flex-col">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search messages..."
                className="pl-10"
              />
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-2">
                {conversations.map((conv, index) => (
                  <div
                    key={conv.id}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${
                      selectedConversation === index
                        ? "bg-primary/10 border-l-4 border-primary"
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedConversation(index)}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                          {conv.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-semibold text-foreground text-sm truncate">
                            {conv.name}
                          </h4>
                          {conv.unread > 0 && (
                            <Badge variant="default" className="ml-2 h-5 min-w-[20px] flex items-center justify-center">
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">{conv.role}</p>
                        <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                        <p className="text-xs text-muted-foreground mt-1">{conv.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-md">
          <CardContent className="p-0 h-full flex flex-col">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                    {conversations[selectedConversation].avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {conversations[selectedConversation].name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {conversations[selectedConversation].role}
                  </p>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.isOwn
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button onClick={handleSendMessage} size="icon">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Messages;
