import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Member {
  name: string;
  age: number;
  department: string;
  available: boolean;
}

@Component({
  selector: 'app-team-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team-manager.html',
  styleUrl: './team-manager.css'
})
export class TeamManager {
  departments: string[] = ['Development', 'Marketing', 'Design'];

  members: Member[] = [
    { name: 'Ahmed', age: 28, department: 'Development', available: true },
    { name: 'Esraa', age: 24, department: 'Marketing', available: false }
  ];

  selectedDepartment: string = 'All';

  viewMode: string = 'card';

  newMember: Member = {
    name: '',
    age: 0,
    department: 'Development',
    available: false
  };

  errorMessage: string = '';

  addMember() {
    const errors: string[] = [];

    if (!this.newMember.name.trim()) {
      errors.push('Name is required');
    }

    if (!this.newMember.age || this.newMember.age <= 0) {
      errors.push('Age must be greater than 0');
    }

    if (errors.length > 0) {
      this.errorMessage = errors.join(' | ');
      return;
    }

    this.errorMessage = '';

    this.members.push({
      name: this.newMember.name,
      age: this.newMember.age,
      department: this.newMember.department,
      available: this.newMember.available
    });

    this.newMember = {
      name: '',
      age: 0,
      department: 'Development',
      available: false
    };
  }

  toggleAvailability(member: Member) {
    member.available = !member.available;
  }

  get filteredMembers(): Member[] {
    if (this.selectedDepartment === 'All') {
      return this.members;
    }
    return this.members.filter(m => m.department === this.selectedDepartment);
  }
}