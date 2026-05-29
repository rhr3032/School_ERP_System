import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import {
  Search,
  Plus,
  Download,
  Eye,
  Edit,
  Users,
  DollarSign,
  Clock,
  Award,
} from 'lucide-react';
import { mockTeachers } from '../data/mock-teachers';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

export default function Teachers() {
  const [teachers, setTeachers] = useState(mockTeachers);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { color: string; label: string }> = {
      active: { color: 'bg-green-100 text-green-700', label: 'Active' },
      inactive: { color: 'bg-gray-100 text-gray-700', label: 'Inactive' },
      on_leave: { color: 'bg-yellow-100 text-yellow-700', label: 'On Leave' },
      resigned: { color: 'bg-red-100 text-red-700', label: 'Resigned' },
    };
    const variant = variants[status] || variants.active;
    return (
      <Badge className={variant.color} variant="secondary">
        {variant.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teacher Management</h1>
          <p className="text-gray-500 mt-1">
            Manage teaching staff and their information
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Teacher
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Teachers</p>
                <p className="text-2xl font-bold">{teachers.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active</p>
                <p className="text-2xl font-bold">
                  {teachers.filter((t) => t.status === 'active').length}
                </p>
              </div>
              <Award className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Salary</p>
                <p className="text-2xl font-bold">
                  ${teachers.reduce((sum, t) => sum + t.salary, 0).toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Departments</p>
                <p className="text-2xl font-bold">
                  {new Set(teachers.map((t) => t.department)).size}
                </p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, employee ID, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Teacher Table */}
      <Card>
        <CardHeader>
          <CardTitle>Teacher List</CardTitle>
          <CardDescription>
            {filteredTeachers.length} teachers found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teacher</TableHead>
                <TableHead>Employee ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={teacher.photo} />
                        <AvatarFallback>
                          {teacher.name.split(' ').map((n) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{teacher.name}</p>
                        <p className="text-sm text-gray-500">{teacher.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{teacher.employeeId}</TableCell>
                  <TableCell>{teacher.department}</TableCell>
                  <TableCell>{teacher.designation}</TableCell>
                  <TableCell>{teacher.experience} years</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">${teacher.salary}/mo</p>
                      <p className="text-xs text-gray-500">
                        +${teacher.hourlyOvertimeRate}/hr OT
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(teacher.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Teacher Details</DialogTitle>
                            <DialogDescription>
                              Complete information about {teacher.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-600">Employee ID</p>
                                <p className="font-medium">{teacher.employeeId}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Department</p>
                                <p className="font-medium">{teacher.department}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Designation</p>
                                <p className="font-medium">{teacher.designation}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Qualification</p>
                                <p className="font-medium">{teacher.qualification}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Experience</p>
                                <p className="font-medium">{teacher.experience} years</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Joining Date</p>
                                <p className="font-medium">{teacher.joiningDate}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Phone</p>
                                <p className="font-medium">{teacher.phone}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Blood Group</p>
                                <p className="font-medium">{teacher.bloodGroup}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Subjects</p>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {teacher.subjects.map((subject) => (
                                  <Badge key={subject} variant="secondary">
                                    {subject}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4 pt-4">
                              <Card>
                                <CardContent className="p-3">
                                  <p className="text-xs text-gray-600">Base Salary</p>
                                  <p className="text-lg font-bold">${teacher.salary}</p>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-3">
                                  <p className="text-xs text-gray-600">House Rent</p>
                                  <p className="text-lg font-bold">${teacher.houseRent}</p>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-3">
                                  <p className="text-xs text-gray-600">Medical</p>
                                  <p className="text-lg font-bold">${teacher.medical}</p>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-3">
                                  <p className="text-xs text-gray-600">OT Rate</p>
                                  <p className="text-lg font-bold">${teacher.hourlyOvertimeRate}</p>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
