import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { mockClasses, ClassRoom } from '../data/mock-classes';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function Classes() {
  const [classes, setClasses] = useState<ClassRoom[]>(() => {
    try {
      const raw = localStorage.getItem('classes');
      if (raw) return JSON.parse(raw) as ClassRoom[];
    } catch (e) {
      // ignore
    }
    return mockClasses;
  });
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editing, setEditing] = useState<ClassRoom | null>(null);

  const filtered = classes.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.teacherInCharge || '').toLowerCase().includes(search.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || c.grade === gradeFilter;
    return matchesSearch && matchesGrade;
  });

  function handleAdd(newClass: ClassRoom) {
    setClasses((s) => [newClass, ...s]);
    setIsAddOpen(false);
  }

  function handleEdit(updated: ClassRoom) {
    setClasses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setEditing(null);
  }

  function handleDelete(id: string) {
    setClasses((s) => s.filter((c) => c.id !== id));
  }

  useEffect(() => {
    try {
      localStorage.setItem('classes', JSON.stringify(classes));
    } catch (e) {
      // ignore
    }
  }, [classes]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Class Management</h1>
          <p className="text-gray-500 mt-1">Manage classes, sections, and assignments</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Class
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Class</DialogTitle>
            </DialogHeader>
            <AddClassForm onAdd={handleAdd} onCancel={() => setIsAddOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input className="pl-10" placeholder="Search classes or teacher..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Grades</SelectItem>
                <SelectItem value="Grade 9">Grade 9</SelectItem>
                <SelectItem value="Grade 10">Grade 10</SelectItem>
                <SelectItem value="Grade 11">Grade 11</SelectItem>
                <SelectItem value="Grade 12">Grade 12</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Classes</CardTitle>
          <CardDescription>{filtered.length} classes found</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Sections</TableHead>
                <TableHead>Teacher</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>{c.name}</TableCell>
                  <TableCell>{c.grade}</TableCell>
                  <TableCell>{c.sections}</TableCell>
                  <TableCell>{c.teacherInCharge || 'Unassigned'}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setEditing(c)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDelete(c.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Dialog open={!!editing} onOpenChange={(open) => { if (!open) setEditing(null); }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Class</DialogTitle>
          </DialogHeader>
          {editing && (
            <EditClassForm
              initial={editing}
              onSave={(c) => handleEdit(c)}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AddClassForm({ onAdd, onCancel }: { onAdd: (c: ClassRoom) => void; onCancel: () => void }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('Grade 9');
  const [sections, setSections] = useState(1);
  const [teacher, setTeacher] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const newClass: ClassRoom = {
      id: `c_${Date.now()}`,
      name: name || `${grade} - New`,
      grade,
      sections: sections || 1,
      teacherInCharge: teacher || undefined,
      subjects: [],
    };
    onAdd(newClass);
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div className="space-y-2">
        <Label htmlFor="name">Class Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Grade 9 - A" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="grade">Grade</Label>
          <Select value={grade} onValueChange={(v) => setGrade(v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Grade 9">Grade 9</SelectItem>
              <SelectItem value="Grade 10">Grade 10</SelectItem>
              <SelectItem value="Grade 11">Grade 11</SelectItem>
              <SelectItem value="Grade 12">Grade 12</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="sections">Sections</Label>
          <Input id="sections" type="number" value={String(sections)} onChange={(e) => setSections(Number(e.target.value))} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="teacher">Teacher In-Charge</Label>
        <Input id="teacher" value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="Mr. John Doe" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Add Class</Button>
      </div>
    </form>
  );
}

function EditClassForm({ initial, onSave, onCancel }: { initial: ClassRoom; onSave: (c: ClassRoom) => void; onCancel: () => void }) {
  const [name, setName] = useState(initial.name);
  const [grade, setGrade] = useState(initial.grade);
  const [sections, setSections] = useState(initial.sections);
  const [teacher, setTeacher] = useState(initial.teacherInCharge || '');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ ...initial, name, grade, sections, teacherInCharge: teacher || undefined });
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div className="space-y-2">
        <Label htmlFor="name">Class Name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Grade 9 - A" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="grade">Grade</Label>
          <Select value={grade} onValueChange={(v) => setGrade(v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Grade 9">Grade 9</SelectItem>
              <SelectItem value="Grade 10">Grade 10</SelectItem>
              <SelectItem value="Grade 11">Grade 11</SelectItem>
              <SelectItem value="Grade 12">Grade 12</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="sections">Sections</Label>
          <Input id="sections" type="number" value={String(sections)} onChange={(e) => setSections(Number(e.target.value))} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="teacher">Teacher In-Charge</Label>
        <Input id="teacher" value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="Mr. John Doe" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
