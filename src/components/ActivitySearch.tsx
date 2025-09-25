import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, 
  Filter, 
  MapPin, 
  DollarSign, 
  Clock, 
  Users, 
  Star,
  X,
  SlidersHorizontal
} from 'lucide-react';

interface SearchFilters {
  query: string;
  category: string;
  location: string;
  priceRange: [number, number];
  ageGroup: string;
  availability: string[];
  rating: number;
  distance: number;
}

interface ActivitySearchProps {
  onFiltersChange: (filters: SearchFilters) => void;
  onSearch: (query: string) => void;
}

export default function ActivitySearch({ onFiltersChange, onSearch }: ActivitySearchProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    location: '',
    priceRange: [0, 100],
    ageGroup: '',
    availability: [],
    rating: 0,
    distance: 10
  });

  const categories = [
    { value: 'stress-relief', label: 'Stress Relief', icon: '🧘' },
    { value: 'depression-support', label: 'Depression Support', icon: '🎨' },
    { value: 'community', label: 'Community', icon: '👥' },
    { value: 'physical-wellness', label: 'Physical Wellness', icon: '🏃' },
    { value: 'creative-expression', label: 'Creative Expression', icon: '🎭' }
  ];

  const ageGroups = [
    { value: 'all-ages', label: 'All Ages' },
    { value: 'teens', label: 'Teens (13-17)' },
    { value: 'young-adults', label: 'Young Adults (18-25)' },
    { value: 'adults', label: 'Adults (26-50)' },
    { value: 'seniors', label: 'Seniors (50+)' }
  ];

  const availabilityOptions = [
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    { value: 'this-week', label: 'This Week' },
    { value: 'weekend', label: 'Weekend' },
    { value: 'morning', label: 'Morning (6AM-12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM-6PM)' },
    { value: 'evening', label: 'Evening (6PM-10PM)' }
  ];

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSearch = (query: string) => {
    setFilters(prev => ({ ...prev, query }));
    onSearch(query);
  };

  const clearFilters = () => {
    const clearedFilters: SearchFilters = {
      query: '',
      category: '',
      location: '',
      priceRange: [0, 100],
      ageGroup: '',
      availability: [],
      rating: 0,
      distance: 10
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category) count++;
    if (filters.location) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 100) count++;
    if (filters.ageGroup) count++;
    if (filters.availability.length > 0) count++;
    if (filters.rating > 0) count++;
    if (filters.distance < 10) count++;
    return count;
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search activities, providers, or keywords..."
          value={filters.query}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 pr-20"
        />
        <Button
          variant="outline"
          size="sm"
          className="absolute right-2 top-1/2 transform -translate-y-1/2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          Filters
          {getActiveFiltersCount() > 0 && (
            <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
              {getActiveFiltersCount()}
            </Badge>
          )}
        </Button>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={filters.category === category.value ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterChange('category', 
              filters.category === category.value ? '' : category.value
            )}
          >
            <span className="mr-1">{category.icon}</span>
            {category.label}
          </Button>
        ))}
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Advanced Filters
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Location */}
            <div className="space-y-2">
              <Label className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Location
              </Label>
              <Input
                placeholder="City, state, or zip code"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              />
            </div>

            {/* Distance */}
            <div className="space-y-2">
              <Label>Distance: {filters.distance} miles</Label>
              <Slider
                value={[filters.distance]}
                onValueChange={(value) => handleFilterChange('distance', value[0])}
                max={50}
                min={1}
                step={1}
                className="w-full"
              />
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <Label className="flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
              </Label>
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => handleFilterChange('priceRange', value)}
                max={200}
                min={0}
                step={5}
                className="w-full"
              />
            </div>

            {/* Age Group */}
            <div className="space-y-2">
              <Label>Age Group</Label>
              <Select value={filters.ageGroup} onValueChange={(value) => handleFilterChange('ageGroup', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select age group" />
                </SelectTrigger>
                <SelectContent>
                  {ageGroups.map((group) => (
                    <SelectItem key={group.value} value={group.value}>
                      {group.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Availability */}
            <div className="space-y-2">
              <Label className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                Availability
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {availabilityOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={option.value}
                      checked={filters.availability.includes(option.value)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          handleFilterChange('availability', [...filters.availability, option.value]);
                        } else {
                          handleFilterChange('availability', 
                            filters.availability.filter(a => a !== option.value)
                          );
                        }
                      }}
                    />
                    <Label htmlFor={option.value} className="text-sm">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <Label className="flex items-center">
                <Star className="h-4 w-4 mr-2" />
                Minimum Rating: {filters.rating > 0 ? `${filters.rating}+ stars` : 'Any'}
              </Label>
              <Slider
                value={[filters.rating]}
                onValueChange={(value) => handleFilterChange('rating', value[0])}
                max={5}
                min={0}
                step={0.5}
                className="w-full"
              />
            </div>

            {/* Active Filters Display */}
            {getActiveFiltersCount() > 0 && (
              <div className="pt-4 border-t">
                <Label className="text-sm font-medium">Active Filters:</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {filters.category && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {categories.find(c => c.value === filters.category)?.label}
                      <button
                        onClick={() => handleFilterChange('category', '')}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {filters.location && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {filters.location}
                      <button
                        onClick={() => handleFilterChange('location', '')}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {(filters.priceRange[0] > 0 || filters.priceRange[1] < 100) && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      ${filters.priceRange[0]}-${filters.priceRange[1]}
                      <button
                        onClick={() => handleFilterChange('priceRange', [0, 100])}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {filters.availability.map((avail) => (
                    <Badge key={avail} variant="secondary" className="flex items-center gap-1">
                      {availabilityOptions.find(a => a.value === avail)?.label}
                      <button
                        onClick={() => handleFilterChange('availability', 
                          filters.availability.filter(a => a !== avail)
                        )}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}



