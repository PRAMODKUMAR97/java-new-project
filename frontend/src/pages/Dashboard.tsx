import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Award, Clock, MessageSquare } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { 
      title: "Overall CIE Score", 
      value: "78%", 
      icon: Award, 
      color: "text-success",
      bgColor: "bg-success/10"
    },
    { 
      title: "Tests Completed", 
      value: "12/15", 
      icon: TrendingUp, 
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    { 
      title: "Pending works", 
      value: "3", 
      icon: Clock, 
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    { 
      title: "Unread Messages", 
      value: "5", 
      icon: MessageSquare, 
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
  ];

  const recentResults = [
    { subject: "Data Structures and algorithm", cie1: 18, cie2: 23, total:  41},
    { subject: "Java with OOPs", cie1: 19, cie2: 24, total: 42 },
    { subject: "DDCO", cie1: 17, cie2: 19,total: 36 },
    { subject: "Operating Systems", cie1: 20, cie2: 19, total: 39 },
    { subject: "Mathmatics", cie1: 20,cie2: 20, total: 40 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Welcome back, Pramod Kumar!</h2>
        <p className="text-muted-foreground">Here's your academic progress overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Recent CIE Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentResults.map((result) => (
                <div key={result.subject} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-foreground">{result.subject}</span>
                    <Badge variant={result.total >= 45 ? "default" : "secondary"}>
                      {result.total}/50
                    </Badge>
                  </div>
                  <Progress value={(result.total / 50) * 100} className="h-2" />
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>CIE1: {result.cie1}/25</span>
                    <span>CIE2: {result.cie2}/25</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              Upcoming Assessments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-foreground">Data Structures and algorithms - CIE 2</h4>
                  <Badge variant="destructive">2 days</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Topics: Trees, Graphs, Hashing</p>
              </div>
              <div className="p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-foreground">operating system - CIE 2</h4>
                  <Badge variant="secondary">5 days</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Topics: Network Layer, Routing</p>
              </div>
              <div className="p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-foreground">Java mini project</h4>
                  <Badge variant="secondary">7 days</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Students cie marks monitoring</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
