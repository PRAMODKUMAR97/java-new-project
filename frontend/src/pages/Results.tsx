import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp, Award, BookOpen } from "lucide-react";

const Results = () => {
  const subjects = [
    { 
      name: "Data Structures and algorithms", 
      code: "CS301",
      cie1: 18, 
      cie2: 23,  
      assignment: 2,
      total: 41,
      maxTotal: 50,
      grade: "A"
    },
    { 
      name: "Java with OOPs", 
      code: "CS302",
      cie1: 19, 
      cie2: 24,  
      assignment: 2,
      total: 42,
      maxTotal: 50,
      grade: "A"
    },
    { 
      name: "DDCO", 
      code: "CS303",
      cie1: 17, 
      cie2: 19,  
      assignment: 2,
      total: 36,
      maxTotal: 50,
      grade: "B+"
    },
    { 
      name: "Operating Systems", 
      code: "CS304",
      cie1: 20, 
      cie2: 19,  
      assignment: 2,
      total: 39,
      maxTotal: 60,
      grade: "A"
    },
    { 
      name: "Mathmatics", 
      code: "CS305",
      cie1: 20, 
      cie2: 20,
      assignment: 2,
      total: 40,
      maxTotal: 50,
      grade: "A"
    },
  ];

  const chartData = subjects.map(s => ({
    name: s.code,
    score: s.total,
    percentage: (s.total / s.maxTotal) * 100
  }));

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-success text-success-foreground';
    if (grade.startsWith('B')) return 'bg-primary text-primary-foreground';
    return 'bg-secondary text-secondary-foreground';
  };

  const getBarColor = (percentage: number) => {
    if (percentage >= 85) return 'hsl(var(--success))';
    if (percentage >= 75) return 'hsl(var(--primary))';
    if (percentage >= 65) return 'hsl(var(--accent))';
    return 'hsl(var(--muted))';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">CIE Results</h2>
        <p className="text-muted-foreground">Continuous Internal Evaluation - Semester 3</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Score</p>
                <p className="text-3xl font-bold text-foreground">64.6/80</p>
                <p className="text-sm text-success mt-1">80.75%</p>
              </div>
              <div className="bg-success/10 p-3 rounded-lg">
                <Award className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Overall CGPA</p>
                <p className="text-3xl font-bold text-foreground">8.4</p>
                <p className="text-sm text-primary mt-1">Grade: A</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Subjects</p>
                <p className="text-3xl font-bold text-foreground">5</p>
                <p className="text-sm text-accent mt-1">All Cleared</p>
              </div>
              <div className="bg-accent/10 p-3 rounded-lg">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md">
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              score: {
                label: "Score",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(entry.percentage)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="cie1">CIE 1</TabsTrigger>
          <TabsTrigger value="cie2">CIE 2</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {subjects.map((subject) => (
            <Card key={subject.code} className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{subject.name}</h3>
                      <p className="text-sm text-muted-foreground">{subject.code}</p>
                    </div>
                    <Badge className={getGradeColor(subject.grade)}>{subject.grade}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">CIE 1</p>
                      <p className="text-lg font-semibold">{subject.cie1}/25</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">CIE 2</p>
                      <p className="text-lg font-semibold">{subject.cie2}/25</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Assignment</p>
                      <p className="text-lg font-semibold">{subject.assignment}/2</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Total</p>
                      <p className="text-lg font-semibold text-primary">{subject.total}/{subject.maxTotal}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{((subject.total / subject.maxTotal) * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={(subject.total / subject.maxTotal) * 100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="cie1" className="space-y-4 mt-6">
          {subjects.map((subject) => (
            <Card key={subject.code}>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-foreground">{subject.name}</h3>
                    <p className="text-sm text-muted-foreground">{subject.code}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{subject.cie1}/25</p>
                    <p className="text-sm text-muted-foreground">{(subject.cie1 / 25 * 100).toFixed(0)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="cie2" className="space-y-4 mt-6">
          {subjects.map((subject) => (
            <Card key={subject.code}>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-foreground">{subject.name}</h3>
                    <p className="text-sm text-muted-foreground">{subject.code}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{subject.cie2}/25</p>
                    <p className="text-sm text-muted-foreground">{(subject.cie2 / 25 * 100).toFixed(0)}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="cie3" className="space-y-4 mt-6">
          {subjects.map((subject) => (
            <Card key={subject.code}>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-foreground">{subject.name}</h3>
                    <p className="text-sm text-muted-foreground">{subject.code}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Results;
