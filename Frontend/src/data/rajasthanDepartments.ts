/**
 * Gujarat Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface GujaratDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Gujarat)
export type DepartmentSection = GujaratDepartmentSection;

export const gujaratDepartments: GujaratDepartmentSection[] = [
  {
    category: 'RTI Gujarat General Administration Department',
    items: [
      'RTI Gujarat General Administration Department',
      'RTI Gujarat Home Department',
      'RTI Gujarat Police Department',
      'RTI Gujarat Law & Justice Department',
      'RTI Gujarat Election Department',
    ]},
  {
    category: 'RTI Gujarat Finance Department',
    items: [
      'RTI Gujarat Finance Department',
      'RTI Gujarat Planning Department',
      'RTI Gujarat Revenue Department',
      'RTI Gujarat Registration & Stamps Department',
    ]},
  {
    category: 'RTI Gujarat Education Department',
    items: [
      'RTI Gujarat Education Department',
      'RTI Gujarat Higher & Technical Education Department',
      'RTI Gujarat Higher & Technical Education Department',
      'RTI Gujarat Rural Development Department',
      'RTI Gujarat Youth, Sports & Cultural Activities Department',
      'RTI Gujarat Science & Technology Department',
    ]},
  {
    category: 'RTI Gujarat Health & Medical Services',
    items: [
      'RTI Gujarat Health & Family Welfare Department',
    ]},
  {
    category: 'RTI Gujarat Infrastructure & Development',
    items: [
      'RTI Gujarat Urban Development & Urban Housing Department',
      'RTI Gujarat Transport Department',
      'RTI Gujarat Rural Development Department',
    ]},
  {
    category: 'RTI Gujarat Agriculture & Rural Economy',
    items: [
      'RTI Gujarat Agriculture, Farmers Welfare & Co-operation Department',
    ]},
  {
    category: 'RTI Gujarat Industries, Commerce & Tourism',
    items: [
      'RTI Gujarat Tourism Department',
    ]},
  {
    category: 'RTI Gujarat Environment & Forest',
    items: [
      'RTI Gujarat Forest & Environment Department',
    ]},
  {
    category: 'RTI Gujarat Social Welfare & Employment',
    items: [
      'RTI Gujarat Labour & Employment Department',
    ]},
  {
    category: 'RTI Gujarat Information Technology & Culture',
    items: []
  }];

// Export for Rajasthan (using Gujarat structure for now)
export const rajasthanDepartments: DepartmentSection[] = gujaratDepartments;
export const jammuAndKashmirDepartments: DepartmentSection[] = gujaratDepartments;

