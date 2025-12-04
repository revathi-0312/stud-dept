'use client';

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Plus, Building2, Loader2 } from "lucide-react"

interface Department {
  _id: string;
  name: string;
  hod: string;
}

export default function Departments() {
  const [name, setName] = useState("");
  const [hod, setHod] = useState("");
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const departmentsQuery = useQuery(api.departments.getDepartments);
  const addDepartmentMutation = useMutation(api.departments.addDepartment);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !hod) return;

    try {
      await addDepartmentMutation({ name, hod });

      setName("");
      setHod("");
      setOpen(false);

      toast({
        title: "Success!",
        description: `Department ${name} has been added successfully.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add department. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] container px-4 py-8 mx-auto max-w-6xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            Departments
          </h1>
          <p className="text-muted-foreground">
            Manage academic departments and their heads
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Plus className="mr-2 h-4 w-4" />
              Add Department
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Add New Department</DialogTitle>
                <DialogDescription>
                  Enter the department details below.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="dept-name">Department Name</Label>
                  <Input
                    id="dept-name"
                    placeholder="e.g., Computer Science"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="hod">Head of Department</Label>
                  <Input
                    id="hod"
                    placeholder="Enter HOD name"
                    value={hod}
                    onChange={(e) => setHod(e.target.value)}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full">
                  Save Department
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Departments Table */}
      <div className="rounded-lg border overflow-hidden bg-card">
        {!departmentsQuery ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : departmentsQuery.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No departments yet</h3>
            <p className="text-muted-foreground mb-4">Get started by adding your first department</p>
            <Button onClick={() => setOpen(true)} variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Add Department
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department Name</TableHead>
                <TableHead>Head of Department</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departmentsQuery.map((dept: Department) => (
                <TableRow key={dept._id}>
                  <TableCell className="font-medium">{dept.name}</TableCell>
                  <TableCell>{dept.hod}</TableCell>
                  <TableCell>
                    <Badge variant="default">Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Stats */}
      {departmentsQuery && departmentsQuery.length > 0 && (
        <div className="mt-6 text-center text-sm text-muted-foreground">
          Total Departments: <span className="font-semibold text-foreground">{departmentsQuery.length}</span>
        </div>
      )}
    </div>
  );
}
