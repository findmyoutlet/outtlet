import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Target, Plus, Edit, Trash2, Calendar, TrendingUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ClientGoalsProps {
  user: any;
}

export function ClientGoals({ user }: ClientGoalsProps) {
  const [goals, setGoals] = useState<any[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "",
    target_date: "",
    priority: "medium"
  });

  useEffect(() => {
    // Mock goals data - will be replaced with real API calls
    setGoals([
      {
        id: 1,
        title: "Manage Daily Anxiety",
        description: "Practice breathing exercises and mindfulness to reduce daily anxiety levels",
        category: "Anxiety Management",
        progress: 75,
        target_date: "2024-02-01",
        priority: "high",
        created_at: "2024-01-01",
        milestones: [
          { id: 1, title: "Learn breathing techniques", completed: true },
          { id: 2, title: "Practice daily meditation", completed: true },
          { id: 3, title: "Identify triggers", completed: true },
          { id: 4, title: "Apply techniques in stressful situations", completed: false }
        ]
      },
      {
        id: 2,
        title: "Improve Sleep Quality",
        description: "Establish a consistent sleep routine and improve sleep hygiene",
        category: "Sleep & Wellness",
        progress: 45,
        target_date: "2024-01-30",
        priority: "high",
        created_at: "2024-01-05",
        milestones: [
          { id: 1, title: "Set consistent bedtime", completed: true },
          { id: 2, title: "Create bedtime routine", completed: true },
          { id: 3, title: "Limit screen time before bed", completed: false },
          { id: 4, title: "Track sleep patterns", completed: false }
        ]
      },
      {
        id: 3,
        title: "Build Social Confidence",
        description: "Gradually increase social interactions and build confidence in social settings",
        category: "Social Skills",
        progress: 30,
        target_date: "2024-03-01",
        priority: "medium",
        created_at: "2024-01-10",
        milestones: [
          { id: 1, title: "Identify social anxiety triggers", completed: true },
          { id: 2, title: "Practice small talk with strangers", completed: false },
          { id: 3, title: "Join a social group or activity", completed: false },
          { id: 4, title: "Attend social events", completed: false }
        ]
      }
    ]);
  }, []);

  const handleAddGoal = () => {
    if (newGoal.title.trim() && newGoal.description.trim()) {
      const goal = {
        ...newGoal,
        id: Date.now(),
        progress: 0,
        created_at: new Date().toISOString(),
        milestones: []
      };
      setGoals([...goals, goal]);
      setNewGoal({
        title: "",
        description: "",
        category: "",
        target_date: "",
        priority: "medium"
      });
      setShowAddForm(false);
    }
  };

  const updateGoalProgress = (goalId: number, milestoneId: number) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map((m: any) => 
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const completedCount = updatedMilestones.filter((m: any) => m.completed).length;
        const progress = Math.round((completedCount / updatedMilestones.length) * 100);
        
        return {
          ...goal,
          milestones: updatedMilestones,
          progress: progress
        };
      }
      return goal;
    }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const averageProgress = goals.length > 0 
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : 0;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Goals & Progress</h1>
          <p className="text-muted-foreground mt-1">Track your mental health journey</p>
        </div>
        <Button onClick={() => setShowAddForm(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Goal
        </Button>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Active Goals</p>
                <p className="text-2xl font-bold">{goals.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Average Progress</p>
                <p className="text-2xl font-bold">{averageProgress}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Goals This Month</p>
                <p className="text-2xl font-bold">{goals.filter(g => 
                  new Date(g.created_at).getMonth() === new Date().getMonth()
                ).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Goal Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Goal</CardTitle>
            <CardDescription>Create a new mental health goal to track</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Goal Title</label>
                <Input
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                  placeholder="e.g., Reduce morning anxiety"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Category</label>
                <Select value={newGoal.category} onValueChange={(value) => setNewGoal({...newGoal, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Anxiety Management">Anxiety Management</SelectItem>
                    <SelectItem value="Depression Support">Depression Support</SelectItem>
                    <SelectItem value="Sleep & Wellness">Sleep & Wellness</SelectItem>
                    <SelectItem value="Social Skills">Social Skills</SelectItem>
                    <SelectItem value="Self-Care">Self-Care</SelectItem>
                    <SelectItem value="Stress Management">Stress Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={newGoal.description}
                onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                placeholder="Describe your goal and how you plan to achieve it..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Target Date</label>
                <Input
                  type="date"
                  value={newGoal.target_date}
                  onChange={(e) => setNewGoal({...newGoal, target_date: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Priority</label>
                <Select value={newGoal.priority} onValueChange={(value) => setNewGoal({...newGoal, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddGoal}>Add Goal</Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal) => (
          <Card key={goal.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-xl">{goal.title}</CardTitle>
                    <Badge variant={getPriorityColor(goal.priority)}>{goal.priority}</Badge>
                    {goal.category && <Badge variant="outline">{goal.category}</Badge>}
                  </div>
                  <CardDescription className="text-base">{goal.description}</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className={`text-sm font-medium ${getProgressColor(goal.progress)}`}>
                      {goal.progress}%
                    </span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                {/* Timeline */}
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Started: {formatDate(goal.created_at)}</span>
                  <span>Target: {formatDate(goal.target_date)}</span>
                </div>

                {/* Milestones */}
                {goal.milestones && goal.milestones.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-3">Milestones</h4>
                    <div className="space-y-2">
                      {goal.milestones.map((milestone: any) => (
                        <div key={milestone.id} className="flex items-center gap-3 p-2 rounded border">
                          <input
                            type="checkbox"
                            checked={milestone.completed}
                            onChange={() => updateGoalProgress(goal.id, milestone.id)}
                            className="h-4 w-4 text-primary"
                          />
                          <span className={milestone.completed ? 'line-through text-muted-foreground' : ''}>
                            {milestone.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {goals.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No goals yet</h3>
            <p className="text-muted-foreground mb-4">
              Start tracking your mental health journey by setting your first goal.
            </p>
            <Button onClick={() => setShowAddForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}