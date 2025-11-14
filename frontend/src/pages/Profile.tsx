import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Phone, Calendar, MapPin, Award } from "lucide-react";

const Profile = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Profile</h2>
        <p className="text-muted-foreground">Manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="shadow-md">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-4xl font-bold mb-4">
                PK
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-1">Pramod kumar</h3>
              <p className="text-muted-foreground mb-4">Computer Science and design Engineering</p>
              <Badge className="mb-4">Semester 3</Badge>
              <div className="w-full space-y-2 mt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="w-4 h-4" />
                  <span>CGPA: 8.4</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>USN: 4CB24CG035</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-md">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="Pramod" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="Kumar" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input id="email" type="email" defaultValue="pro9741165734@gmail.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <Input id="phone" type="tel" defaultValue="+91 9741165734" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dob" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Date of Birth
                </Label>
                <Input id="dob" type="date" defaultValue="2006-04-13" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Input id="bloodGroup" defaultValue="O+" />
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address
              </Label>
              <Input id="address" defaultValue="123 Main Street, Mangalore, Karnataka" />
            </div>

            <div className="flex justify-end gap-4">
              <Button variant="outline">Cancel</Button>
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md">
        <CardHeader>
          <CardTitle>Academic Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label>USN</Label>
              <p className="text-lg font-semibold text-foreground">4CB24CG035</p>
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <p className="text-lg font-semibold text-foreground">Computer Science and design Engineering</p>
            </div>
            <div className="space-y-2">
              <Label>Semester</Label>
              <p className="text-lg font-semibold text-foreground">3rd Semester</p>
            </div>
            <div className="space-y-2">
              <Label>Batch</Label>
              <p className="text-lg font-semibold text-foreground">2024-2028</p>
            </div>
            <div className="space-y-2">
              <Label>Section</Label>
              <p className="text-lg font-semibold text-foreground">H</p>
            </div>
            <div className="space-y-2">
              <Label>Current CGPA</Label>
              <p className="text-lg font-semibold text-primary">8.4</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
