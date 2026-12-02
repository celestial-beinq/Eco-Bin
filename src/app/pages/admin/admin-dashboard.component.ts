import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../../components/icon/icon.component';
import { TablePagerComponent } from '../../components/table-pager/table-pager.component';
import { AuthService } from '../../shared/auth';
import { TablePager } from '../../shared/table-pager';

export interface HaulerCrewCard {
  id: string;
  name: string;
  crewLead?: string;
  verified?: boolean;
  rating?: number;
  tripsCount?: number;
  isNew?: boolean;
  badgeLabel?: string;
  depotLocation: string;
  distance: string;
  capacity: string;
  capacityLabel: string;
  vehicleType: string;
  truckId: string;
  saved: boolean;
  dispatched: boolean;
  statusText: string;
  statusType: 'available' | 'busy' | 'maintenance';
  avatar?: string;
  initials?: string;
  initialBg?: string;
}

export interface ManifestRecord {
  id: string;
  zone: string;
  wasteType: string;
  tonnage: string;
  assignedCrew: string;
  truckNumber: string;
  status: 'In Progress' | 'Dispatched' | 'Completed' | 'Pending';
  time: string;
}

export interface OperationHeaderInfo {
  title: string;
  category: string;
  status: string;
  fleetDispatched: string;
  dispatchedCount: string;
  estimatedTonnage: string;
  overflowAlerts: number;
  recoveryHubs: number;
  slaCompliance: string;
  startDate: string;
  targetDate: string;
  zoneLocation: string;
  manifestId: string;
  operationsLead: string;
}

export type CustomerCategoryType = 'HOUSEHOLD' | 'BUSINESS' | 'OCCASIONAL' | 'GENERAL' | 'Commercial' | 'Residential' | 'Industrial' | 'Recycling Partner';

export interface CustomerAccount {
  id: string;
  accountNumber: string;
  name: string;
  category: CustomerCategoryType;
  subType?: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  lga: string;
  servicePlan: string;
  pickupFrequency: string;
  binAllocation: string;
  monthlyTonnage: string;
  esgTier: 'Platinum ESG' | 'Gold Partner' | 'Green Verified' | 'Silver Eco';
  status: 'Active' | 'Scheduled' | 'Pending Review' | 'Suspended';
  avatar?: string;
  initials: string;
  initialBg: string;
  lastPickupDate: string;
  nextPickupDate: string;
  availableServices?: string[];
  activeService?: string;
}

export interface CleaningStaffMember {
  id: string;
  staffCode: string;
  name: string;
  gender: 'Male' | 'Female';
  role: 'Cleaning Staff' | 'Supervisor' | 'Senior Specialist';
  isSupervisor: boolean;
  assignedLocation: string;
  assignedSupervisorName?: string;
  assignedTeamMembersCount?: number;
  phone: string;
  status: 'On Duty' | 'At Location' | 'Available' | 'On Leave';
  shiftsCompleted: number;
  rating: number;
  avatar?: string;
  initials: string;
  initialBg: string;
}

export interface DriverRecord {
  id: string;
  driverCode: string;
  name: string;
  phone: string;
  licenseNumber: string;
  assignedTruckId: string;
  assignedTruckPlate: string;
  truckType: string;
  assignedStaffTeam: string[];
  assignedSupervisor: string;
  assignedLocation: string;
  missionType: 'Household Cleaning' | 'Business Site Clearing' | 'Event Clean up' | 'Road side clean up' | 'Waste Collection';
  status: 'En Route to Location' | 'On Site with Staff' | 'Returning to Depot' | 'Available / Idle';
  tripsToday: number;
  initials: string;
  initialBg: string;
}

export interface OneOffCustomerRequest {
  id: string;
  requestCode: string;
  customerName: string;
  customerCategory: 'Household' | 'Business' | 'Occasional' | 'General';
  isNewCustomer: boolean;
  requestType: 'Once / New Customer' | 'On-Demand';
  serviceRequested: 
    | 'Weekly or Daily Cleaning'
    | 'Waste Disposal Request'
    | 'Site Clearing'
    | 'Event Clean up & Waste Disposal'
    | 'Road side clean up & Waste Disposal';
  specificNeeds: string;
  contactPhone: string;
  locationAddress: string;
  zoneLga: string;
  requestedDate: string;
  preferredTime: string;
  urgency: 'Urgent' | 'High' | 'Normal';
  status: 'Pending' | 'Staff & Driver Assigned' | 'Dispatched' | 'In Progress' | 'Completed';
  assignedDriver?: string;
  assignedSupervisor?: string;
  assignedStaffCrew?: string;
  assignedTruckPlate?: string;
  estimatedFee: string;
}

export interface CollectionScheduleRecord {
  id: string;
  scheduleCode: string;
  clientName: string;
  category: 'Household' | 'Business' | 'Events & Occasions' | 'Construction Site';
  serviceType: 'Cleaning' | 'Waste Disposal' | 'Site Clearing' | 'Event Clean up & Sanitation' | 'Combined Cleaning & Disposal';
  frequency: 'Every day' | 'Every 2 days' | 'Weekly' | 'Monthly';
  timeSlot: string;
  recurrenceDays: string;
  location: string;
  lga: string;
  assignedSupervisor: string;
  assignedDriver: string;
  assignedTruck: string;
  staffCount: number;
  nextRunDate: string;
  status: 'Active' | 'In Progress Today' | 'Upcoming' | 'Paused';
}

export interface WasteTruckFleetRecord {
  id: string;
  truckCode: string;
  plateNumber: string;
  vehicleModel: string;
  vehicleType: 'Compactor Truck' | 'Roll-off Skip Loader' | 'Mini Tipper Van' | 'Mechanical Road Sweeper' | 'Heavy Waste Hauler';
  capacityTons: string;
  currentFuel: number;
  assignedDriver: string;
  assignedDriverPhone: string;
  assignedSupervisor: string;
  assignedStaffTeam: string[];
  assignmentMission: 'Cleaning' | 'Waste Collection' | 'Site Clearing' | 'Event Clean up' | 'Road side clean up';
  assignedCustomerOrSite: string;
  customerCategory: 'Household' | 'Business' | 'Occasions' | 'General';
  destinationLocation: string;
  lga: string;
  status: 'Dispatched & On Route' | 'On Site Collecting' | 'Disposal at Landfill' | 'In Depot / Available' | 'In Maintenance';
  statusType: 'active' | 'busy' | 'available' | 'maintenance';
}

// ==========================================
// BILLING (Payments & Billing page)
// ==========================================
export type BillingCategory = 'HOUSEHOLD' | 'BUSINESS' | 'OCCASIONAL' | 'GENERAL';

export interface BillingPriceFields {
  price: number;        // price per unit
  base?: number;        // fixed base charge (events)
  minimum?: number;     // minimum charge per job
}

export interface BillingRate extends BillingPriceFields {
  id: string;
  service: string;
  icon: string;
  basis: string;        // how it is charged
  unit: string;         // what the price is per, e.g. "visit"
  includedQty?: number; // units covered by the base charge
  exampleQty: number;   // quantity used in the worked example
  exampleUnit: string;  // e.g. "visits"
  per: string;          // example total is per month / job / event
}

export interface BillingTariff {
  key: BillingCategory;
  name: string;
  icon: string;
  model: string;     // billing model
  cycle: string;     // when the bill goes out
  due: string;       // payment deadline
  methods: string[]; // accepted payment methods
  note: string;
  rates: BillingRate[];
}

export interface BillingInvoice {
  id: string;
  invoiceNo: string;
  customerName: string;
  accountNumber: string;
  category: BillingCategory;
  service: string;
  breakdown: string; // how the amount was calculated
  amount: number;
  paid: number;
  period: string;
  dueDate: string;
  method: 'Direct Debit' | 'Card' | 'Bank Transfer' | 'Corporate Invoicing';
  status: 'Paid' | 'Part-paid' | 'Pending' | 'Overdue';
}

export interface TransactionRecord {
  id: string;
  reference: string;
  customerName: string;
  accountNumber: string;
  serviceType: string;
  amount: number;
  formattedAmount: string;
  date: string;
  time: string;
  paymentMethod: 'Bank Transfer' | 'Corporate Invoicing' | 'Card' | 'Direct Debit';
  status: 'Completed' | 'Pending' | 'Processing';
  invoiceId: string;
}

export interface CollectionRequestRecord {
  id: string;
  requestCode: string;
  customerName: string;
  accountNumber: string;
  location: string;
  lga: string;
  wasteType: string;
  volume: string;
  priority: 'Urgent' | 'High' | 'Normal' | 'Scheduled';
  scheduledDate: string;
  status: 'Pending' | 'Dispatched' | 'In Progress' | 'Completed';
  assignedCrew?: string;
  truckId?: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  category: 'Fleet & Telemetry' | 'Collection Requests' | 'Billing & Invoices' | 'Broadcasts & ESG' | 'System Alerts';
  severity: 'critical' | 'warning' | 'info' | 'success';
  timestamp: string;
  timeAgo: string;
  targetEntity?: string;
  zone?: string;
  read: boolean;
  pinned?: boolean;
  actionRequired?: boolean;
  actionLabel?: string;
  actionType?: 'dispatch' | 'view_invoice' | 'view_request' | 'resolve' | 'telemetry';
  source?: string;
}

/* The type is erased at build time, so no records reach the browser bundle */
import type { DashboardData } from '../../../server/dashboard-data';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, IconComponent, TablePagerComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
  // Loaded by the route resolver from the admin-only API
  private readonly data = inject(ActivatedRoute).snapshot.data['dashboard'] as DashboardData;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  async signOut(event: Event): Promise<void> {
    event.preventDefault();
    if (await this.auth.signOut()) {
      await this.router.navigate(['/']);
    } else {
      this.triggerToast('Could not sign out. Check your connection and try again.');
    }
  }

  // Sidebar state
  sidebarOpen = signal<boolean>(true);
  mobileSidebarOpen = signal<boolean>(false);
  activeSidebarItem = signal<string>('Dashboard Overview');
  routesTreeExpanded = signal<boolean>(true);

  // View format toggle: 'table' or 'grid' (defaults to 'table')
  viewMode = signal<'table' | 'grid'>('table');

  // Main & Sub Tabs
  activeMainTab = signal<'ROUTE DETAILS' | 'WASTE STREAMS' | 'SLA & COMPLIANCE'>('ROUTE DETAILS');
  activeSubTab = signal<'CREWS' | 'MANIFESTS' | 'CUSTOMERS' | 'WEIGHBRIDGE' | 'COMPACTORS' | 'BINS' | 'CERTIFICATES' | 'ESG AUDIT'>('CREWS');

  // Customer Management Signals
  customerSearchQuery = signal<string>('');
  customerCategoryFilter = signal<string>('All');
  customerStatusFilter = signal<string>('All');
  newCustomerModalOpen = signal<boolean>(false);
  customerDetailsModalOpen = signal<boolean>(false);
  selectedCustomer = signal<CustomerAccount | null>(null);

  newCustomerForm = {
    name: '',
    category: 'Commercial' as 'Commercial' | 'Residential' | 'Industrial' | 'Recycling Partner',
    contactPerson: '',
    phone: '',
    email: '',
    lga: 'Eti-Osa (Victoria Island / Lekki)',
    address: '',
    servicePlan: 'Commercial Waste & Recovery',
    pickupFrequency: 'Daily (Morning)',
    binAllocation: '4x 1,100L Heavy-duty Bins',
    monthlyTonnage: '12.0 T / mo',
    esgTier: 'Gold Partner' as 'Platinum ESG' | 'Gold Partner' | 'Green Verified' | 'Silver Eco'
  };

  customers = signal<CustomerAccount[]>(this.data.customers);

  // ==========================================
  // STAFF & DRIVERS DATASET
  // 1. Cleaning Staff (Male & Female, Supervisors follow staff to locations)
  // 2. Drivers (Drivers assigned with staffs to locations)
  // ==========================================
  staffSubTab = signal<'staff' | 'drivers'>('staff');
  staffGenderFilter = signal<string>('All');
  staffRoleFilter = signal<string>('All');
  staffLocationFilter = signal<string>('All');
  assignStaffModalOpen = signal<boolean>(false);
  selectedStaff = signal<CleaningStaffMember | null>(null);
  assignDriverModalOpen = signal<boolean>(false);
  selectedDriver = signal<DriverRecord | null>(null);

  cleaningStaff = signal<CleaningStaffMember[]>(this.data.cleaningStaff);

  drivers = signal<DriverRecord[]>(this.data.drivers);

  // ==========================================
  // REQUEST PAGE DATASET
  // Shows all requests from all customers, businesses, occasions.
  // Note: Request comes as once, new customers
  // ==========================================
  requestCategoryFilter = signal<string>('All');
  requestStatusFilter = signal<string>('All');
  newOneOffRequestModalOpen = signal<boolean>(false);
  assignRequestModalOpen = signal<boolean>(false);
  selectedOneOffRequest = signal<OneOffCustomerRequest | null>(null);

  newOneOffRequestForm = {
    customerName: '',
    customerCategory: 'Household' as 'Household' | 'Business' | 'Occasional' | 'General',
    serviceRequested: 'Weekly or Daily Cleaning' as OneOffCustomerRequest['serviceRequested'],
    specificNeeds: '',
    contactPhone: '',
    locationAddress: '',
    zoneLga: 'Eti-Osa (Victoria Island / Lekki)',
    urgency: 'Normal' as 'Urgent' | 'High' | 'Normal',
    estimatedFee: '₦75,000'
  };

  oneOffRequests = signal<OneOffCustomerRequest[]>(this.data.oneOffRequests);

  // ==========================================
  // COLLECTION SCHEDULE DATASET
  // Shows all schedules of cleaning, waste disposal.
  // Household, business, events, construction site for Every day, 2 days, weekly, monthly
  // ==========================================
  scheduleFrequencyFilter = signal<string>('All');
  scheduleCategoryFilter = signal<string>('All');
  newScheduleModalOpen = signal<boolean>(false);

  newScheduleForm = {
    clientName: '',
    category: 'Household' as CollectionScheduleRecord['category'],
    serviceType: 'Cleaning' as CollectionScheduleRecord['serviceType'],
    frequency: 'Every day' as CollectionScheduleRecord['frequency'],
    timeSlot: '07:00 AM',
    recurrenceDays: 'Daily',
    location: '',
    lga: 'Eti-Osa (Victoria Island / Lekki)',
    assignedSupervisor: 'Sarah Oladipo',
    assignedDriver: 'Babatunde Fashola',
    assignedTruck: 'LKK-401-VI',
    staffCount: 4
  };

  schedules = signal<CollectionScheduleRecord[]>(this.data.schedules);

  // ==========================================
  // FLEET MANAGEMENT DATASET
  // Shows waste trucks and who they are assigned to for cleaning or waste collection
  // from all customers, businesses, occasions.
  // ==========================================
  fleetMissionFilter = signal<string>('All');
  fleetStatusFilter = signal<string>('All');
  assignFleetModalOpen = signal<boolean>(false);
  selectedFleetTruck = signal<WasteTruckFleetRecord | null>(null);

  fleetTrucks = signal<WasteTruckFleetRecord[]>(this.data.fleetTrucks);

  // Request Service Modal state (triggered from Customer Page)
  requestServiceModalOpen = signal<boolean>(false);
  selectedCustomerForService = signal<CustomerAccount | null>(null);
  serviceRequestForm = {
    customerId: '',
    customerName: '',
    category: 'HOUSEHOLD' as CustomerCategoryType,
    serviceType: 'Weekly Cleaning',
    cleaningFrequency: 'Weekly' as 'Weekly' | 'Daily',
    preferredDate: '',
    notes: ''
  };

  // Search & Filters
  searchQuery = signal<string>('');
  availableOnly = signal<boolean>(false);
  filterModalOpen = signal<boolean>(false);
  newRouteModalOpen = signal<boolean>(false);
  teamModalOpen = signal<boolean>(false);
  notificationsOpen = signal<boolean>(false);
  toastMessage = signal<string | null>(null);

  // Table Tabs & Pagination State
  activeTableTab = signal<'transactions' | 'customers' | 'requests' | 'crews'>('transactions');
  currentPage = signal<number>(1);
  pageSize = signal<number>(5);
  tableSearchQuery = signal<string>('');

  // Per-table search text for the dedicated pages (kept separate so typing on one page doesn't filter another)
  staffSearchQuery = signal<string>('');
  driverSearchQuery = signal<string>('');
  requestSearchQuery = signal<string>('');
  scheduleSearchQuery = signal<string>('');
  fleetSearchQuery = signal<string>('');
  tableStatusFilter = signal<string>('All');

  // Transactions Dataset (Recent Waste Operations Billing & Payments)
  transactions = signal<TransactionRecord[]>(this.data.transactions);

  // Collection Requests Dataset
  collectionRequests = signal<CollectionRequestRecord[]>(this.data.collectionRequests);

  // Dashboard Overview Metrics
  overviewStats = signal(this.data.overviewStats);

  // Operation Details
  operationInfo = signal<OperationHeaderInfo>(this.data.operationInfo);

  // Hauler Crew Cards for EcoBin Fleet
  crews = signal<HaulerCrewCard[]>(this.data.crews);

  // Manifests for table view
  manifests = signal<ManifestRecord[]>(this.data.manifests);

  // Computed filtered list for Crews
  filteredCrews = computed(() => {
    let list = this.crews();
    const query = this.tableSearchQuery().toLowerCase().trim();
    const availableOnly = this.availableOnly();

    if (availableOnly) {
      list = list.filter(c => c.statusType === 'available');
    }

    if (query) {
      list = list.filter(c =>
        c.name.toLowerCase().includes(query) ||
        (c.crewLead && c.crewLead.toLowerCase().includes(query)) ||
        c.depotLocation.toLowerCase().includes(query) ||
        c.capacity.toLowerCase().includes(query) ||
        c.vehicleType.toLowerCase().includes(query)
      );
    }

    return list;
  });

  // Computed filtered list for Customers
  // Computed filtered list for Customers (Support 4 Dashboard Categories)
  filteredCustomers = computed(() => {
    let list = this.customers();
    const query = this.customerSearchQuery().toLowerCase().trim();
    const category = this.customerCategoryFilter();
    const status = this.customerStatusFilter();

    if (category !== 'All') {
      if (category === 'HOUSEHOLD' || category === 'Household') {
        list = list.filter(c => c.category === 'HOUSEHOLD' || c.category === 'Residential');
      } else if (category === 'BUSINESS' || category === 'Business') {
        list = list.filter(c => c.category === 'BUSINESS' || c.category === 'Commercial' || c.category === 'Industrial');
      } else if (category === 'OCCASIONAL' || category === 'Occasional') {
        list = list.filter(c => c.category === 'OCCASIONAL');
      } else if (category === 'GENERAL' || category === 'General') {
        list = list.filter(c => c.category === 'GENERAL' || c.category === 'Recycling Partner');
      } else {
        list = list.filter(c => c.category === category);
      }
    }

    if (status !== 'All') {
      list = list.filter(c => c.status === status);
    }

    if (query) {
      list = list.filter(c =>
        c.name.toLowerCase().includes(query) ||
        c.accountNumber.toLowerCase().includes(query) ||
        c.contactPerson.toLowerCase().includes(query) ||
        c.address.toLowerCase().includes(query) ||
        c.lga.toLowerCase().includes(query) ||
        c.phone.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.servicePlan.toLowerCase().includes(query) ||
        (c.subType && c.subType.toLowerCase().includes(query))
      );
    }

    return list;
  });

  // Category counts for Customer Page
  householdCount = computed(() => this.customers().filter(c => c.category === 'HOUSEHOLD' || c.category === 'Residential').length);
  businessCount = computed(() => this.customers().filter(c => c.category === 'BUSINESS' || c.category === 'Commercial' || c.category === 'Industrial').length);
  occasionalCount = computed(() => this.customers().filter(c => c.category === 'OCCASIONAL').length);
  generalCount = computed(() => this.customers().filter(c => c.category === 'GENERAL' || c.category === 'Recycling Partner').length);

  // Customer segment cards (Customer page): drive the 4 filter cards from one list
  customerSegments = computed(() => {
    const segments = [
      {
        key: 'HOUSEHOLD',
        name: 'Household',
        subtitle: 'Neighborhood & Apartments',
        tone: 'household',
        count: this.householdCount(),
        services: ['Weekly / daily cleaning', 'Waste disposal'],
        fleet: 'Curbside & Multi-Tenant'
      },
      {
        key: 'BUSINESS',
        name: 'Business',
        subtitle: 'Industrial, Company, Service',
        tone: 'business',
        count: this.businessCount(),
        services: ['Weekly / daily cleaning', 'Waste disposal', 'Site clearing'],
        fleet: 'Heavy Roll-off & Balers'
      },
      {
        key: 'OCCASIONAL',
        name: 'Occasional',
        subtitle: 'Events & Parties',
        tone: 'occasional',
        count: this.occasionalCount(),
        services: ['Event clean-up & disposal'],
        fleet: 'Overnight & On-Demand'
      },
      {
        key: 'GENERAL',
        name: 'General',
        subtitle: 'Roadside & Public Spaces',
        tone: 'general',
        count: this.generalCount(),
        services: ['Roadside clean-up & disposal'],
        fleet: 'Highway & Public Sweeps'
      }
    ];
    const total = segments.reduce((sum, s) => sum + s.count, 0);
    return segments.map(s => ({ ...s, share: total ? Math.round((s.count / total) * 100) : 0 }));
  });

  toggleCustomerSegment(key: string): void {
    this.setCustomerCategoryFilter(this.customerCategoryFilter() === key ? 'All' : key);
  }

  // Service request actions offered per customer category (Customers table)
  private readonly serviceActionsByCategory: Record<string, { label: string; request: string; icon: string; tone: string }[]> = {
    HOUSEHOLD: [
      { label: 'Weekly / daily cleaning', request: 'Weekly Cleaning', icon: 'broom', tone: 'green' },
      { label: 'Waste disposal', request: 'Waste Disposal Request', icon: 'trash', tone: 'teal' },
    ],
    BUSINESS: [
      { label: 'Weekly / daily cleaning', request: 'Daily Cleaning', icon: 'broom', tone: 'green' },
      { label: 'Waste disposal', request: 'Waste Disposal Request', icon: 'trash', tone: 'teal' },
      { label: 'Site clearing', request: 'Site Clearing', icon: 'shovel', tone: 'orange' },
    ],
    OCCASIONAL: [
      { label: 'Event clean-up & disposal', request: 'Event Clean up & Waste Disposal', icon: 'party', tone: 'purple' },
    ],
    GENERAL: [
      { label: 'Roadside clean-up & disposal', request: 'Road side clean up & Waste Disposal', icon: 'road', tone: 'blue' },
    ],
  };

  customerServiceActions(cst: CustomerAccount) {
    const c = cst.category;
    const key =
      c === 'HOUSEHOLD' || c === 'Residential' ? 'HOUSEHOLD' :
      c === 'BUSINESS' || c === 'Commercial' || c === 'Industrial' ? 'BUSINESS' :
      c === 'OCCASIONAL' ? 'OCCASIONAL' :
      c === 'GENERAL' || c === 'Recycling Partner' ? 'GENERAL' : '';
    return this.serviceActionsByCategory[key] ?? [];
  }

  // ==========================================
  // STAFF & DRIVERS COMPUTED
  // ==========================================
  filteredCleaningStaff = computed(() => {
    let list = this.cleaningStaff();
    const gender = this.staffGenderFilter();
    const role = this.staffRoleFilter();
    const location = this.staffLocationFilter();
    const query = this.staffSearchQuery().toLowerCase().trim();

    if (gender !== 'All') {
      list = list.filter(s => s.gender === gender);
    }

    if (role === 'Supervisor') {
      list = list.filter(s => s.isSupervisor);
    } else if (role === 'Cleaning Staff') {
      list = list.filter(s => !s.isSupervisor);
    }

    if (location !== 'All') {
      list = list.filter(s => s.assignedLocation.toLowerCase().includes(location.toLowerCase()));
    }

    if (query) {
      list = list.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.staffCode.toLowerCase().includes(query) ||
        s.assignedLocation.toLowerCase().includes(query) ||
        (s.assignedSupervisorName && s.assignedSupervisorName.toLowerCase().includes(query))
      );
    }

    return list;
  });

  filteredDrivers = computed(() => {
    let list = this.drivers();
    const query = this.driverSearchQuery().toLowerCase().trim();

    if (query) {
      list = list.filter(d =>
        d.name.toLowerCase().includes(query) ||
        d.driverCode.toLowerCase().includes(query) ||
        d.licenseNumber.toLowerCase().includes(query) ||
        d.assignedTruckPlate.toLowerCase().includes(query) ||
        d.assignedLocation.toLowerCase().includes(query) ||
        d.assignedSupervisor.toLowerCase().includes(query) ||
        d.assignedStaffTeam.some(st => st.toLowerCase().includes(query))
      );
    }

    return list;
  });

  maleStaffCount = computed(() => this.cleaningStaff().filter(s => s.gender === 'Male').length);
  femaleStaffCount = computed(() => this.cleaningStaff().filter(s => s.gender === 'Female').length);
  supervisorsCount = computed(() => this.cleaningStaff().filter(s => s.isSupervisor).length);
  staffAtLocationsCount = computed(() => this.cleaningStaff().filter(s => s.status === 'At Location' || s.status === 'On Duty').length);
  activeDriversCount = computed(() => this.drivers().filter(d => d.status.includes('On Site') || d.status.includes('En Route')).length);

  // ==========================================
  // REQUEST PAGE COMPUTED (One-Off / New Customer)
  // ==========================================
  filteredOneOffRequests = computed(() => {
    let list = this.oneOffRequests();
    const category = this.requestCategoryFilter();
    const status = this.requestStatusFilter();
    const query = this.requestSearchQuery().toLowerCase().trim();

    if (category !== 'All') {
      list = list.filter(r => r.customerCategory.toLowerCase() === category.toLowerCase());
    }

    if (status !== 'All') {
      list = list.filter(r => r.status === status);
    }

    if (query) {
      list = list.filter(r =>
        r.requestCode.toLowerCase().includes(query) ||
        r.customerName.toLowerCase().includes(query) ||
        r.serviceRequested.toLowerCase().includes(query) ||
        r.locationAddress.toLowerCase().includes(query) ||
        r.zoneLga.toLowerCase().includes(query) ||
        r.specificNeeds.toLowerCase().includes(query) ||
        (r.assignedDriver && r.assignedDriver.toLowerCase().includes(query))
      );
    }

    return list;
  });

  pendingOneOffRequestsCount = computed(() => this.oneOffRequests().filter(r => r.status === 'Pending').length);

  // ==========================================
  // COLLECTION SCHEDULE COMPUTED
  // ==========================================
  filteredSchedules = computed(() => {
    let list = this.schedules();
    const freq = this.scheduleFrequencyFilter();
    const cat = this.scheduleCategoryFilter();
    const query = this.scheduleSearchQuery().toLowerCase().trim();

    if (freq !== 'All') {
      list = list.filter(s => s.frequency === freq);
    }

    if (cat !== 'All') {
      list = list.filter(s => s.category.toLowerCase().includes(cat.toLowerCase()));
    }

    if (query) {
      list = list.filter(s =>
        s.scheduleCode.toLowerCase().includes(query) ||
        s.clientName.toLowerCase().includes(query) ||
        s.serviceType.toLowerCase().includes(query) ||
        s.location.toLowerCase().includes(query) ||
        s.assignedDriver.toLowerCase().includes(query) ||
        s.assignedSupervisor.toLowerCase().includes(query)
      );
    }

    return list;
  });

  dailySchedulesCount = computed(() => this.schedules().filter(s => s.frequency === 'Every day').length);
  twoDaySchedulesCount = computed(() => this.schedules().filter(s => s.frequency === 'Every 2 days').length);
  weeklySchedulesCount = computed(() => this.schedules().filter(s => s.frequency === 'Weekly').length);
  monthlySchedulesCount = computed(() => this.schedules().filter(s => s.frequency === 'Monthly').length);

  /** Frequency columns on the Collection Schedule page (each one filters the table). */
  scheduleFrequencyStats = computed(() => [
    { key: 'Every day', label: 'Daily', icon: 'calendar-check', tone: 'daily', count: this.dailySchedulesCount(), hint: 'Morning & night sweeps' },
    { key: 'Every 2 days', label: 'Every 2 days', icon: 'repeat', tone: 'alternate', count: this.twoDaySchedulesCount(), hint: 'Mon / Wed / Fri cycle' },
    { key: 'Weekly', label: 'Weekly', icon: 'calendar-range', tone: 'weekly', count: this.weeklySchedulesCount(), hint: 'Set day each week' },
    { key: 'Monthly', label: 'Monthly', icon: 'calendar-days', tone: 'monthly', count: this.monthlySchedulesCount(), hint: 'Industrial & bulk' },
  ]);

  // ==========================================
  // FLEET MANAGEMENT COMPUTED
  // ==========================================
  filteredFleetTrucks = computed(() => {
    let list = this.fleetTrucks();
    const mission = this.fleetMissionFilter();
    const status = this.fleetStatusFilter();
    const query = this.fleetSearchQuery().toLowerCase().trim();

    if (mission !== 'All') {
      list = list.filter(t => t.customerCategory.toLowerCase() === mission.toLowerCase() || t.assignmentMission.toLowerCase().includes(mission.toLowerCase()));
    }

    if (status !== 'All') {
      if (status === 'Dispatched') {
        list = list.filter(t => t.statusType === 'busy' || t.statusType === 'active');
      } else if (status === 'Available') {
        list = list.filter(t => t.statusType === 'available');
      } else if (status === 'Maintenance') {
        list = list.filter(t => t.statusType === 'maintenance');
      }
    }

    if (query) {
      list = list.filter(t =>
        t.truckCode.toLowerCase().includes(query) ||
        t.plateNumber.toLowerCase().includes(query) ||
        t.vehicleModel.toLowerCase().includes(query) ||
        t.assignedDriver.toLowerCase().includes(query) ||
        t.assignedSupervisor.toLowerCase().includes(query) ||
        t.assignedCustomerOrSite.toLowerCase().includes(query) ||
        t.destinationLocation.toLowerCase().includes(query)
      );
    }

    return list;
  });

  dispatchedTrucksCount = computed(() => this.fleetTrucks().filter(t => t.statusType === 'busy' || t.statusType === 'active').length);
  availableTrucksCount = computed(() => this.fleetTrucks().filter(t => t.statusType === 'available').length);

  // ==========================================
  // PAGINATION FOR DEDICATED PAGE TABLES
  // ==========================================
  customersPager = new TablePager(this.filteredCustomers);
  staffPager = new TablePager(this.filteredCleaningStaff);
  driversPager = new TablePager(this.filteredDrivers);
  oneOffRequestsPager = new TablePager(this.filteredOneOffRequests);
  schedulesPager = new TablePager(this.filteredSchedules);
  fleetPager = new TablePager(this.filteredFleetTrucks);

  // ==========================================
  // PAYMENTS & BILLING
  // ==========================================

  /**
   * Price list: how each customer category is charged.
   * These are the defaults; admins can change prices on the Payments & Billing page.
   */
  private readonly defaultBillingTariffs: BillingTariff[] = this.data.defaultBillingTariffs;

  private readonly ratesStorageKey = 'ecobin.billing-rates';

  billingTariffs = signal<BillingTariff[]>(this.withSavedRates(this.defaultBillingTariffs));

  selectedTariffKey = signal<BillingCategory>('HOUSEHOLD');
  selectedTariff = computed(() => this.billingTariffs().find(t => t.key === this.selectedTariffKey())!);

  // ---- Price editing ----
  editingPrices = signal(false);
  priceDraft = signal<Record<string, BillingPriceFields>>({});
  priceEditError = signal('');

  startPriceEdit(): void {
    const draft: Record<string, BillingPriceFields> = {};
    for (const t of this.billingTariffs()) {
      for (const r of t.rates) draft[r.id] = { price: r.price, base: r.base, minimum: r.minimum };
    }
    this.priceDraft.set(draft);
    this.priceEditError.set('');
    this.editingPrices.set(true);
  }

  /** Start editing and put the cursor in this rate's price box. */
  editRate(rateId: string): void {
    this.startPriceEdit();
    setTimeout(() => {
      if (typeof document === 'undefined') return;
      const input = document.getElementById('price-' + rateId) as HTMLInputElement | null;
      input?.focus();
      input?.select();
    });
  }

  cancelPriceEdit(): void {
    this.editingPrices.set(false);
    this.priceEditError.set('');
  }

  setPriceDraft(rateId: string, field: keyof BillingPriceFields, value: number | string | null): void {
    const n = value === null || value === '' ? NaN : Number(value);
    this.priceDraft.update(d => ({ ...d, [rateId]: { ...d[rateId], [field]: n } }));
  }

  savePriceEdit(): void {
    const draft = this.priceDraft();
    const bad = Object.values(draft).some(f =>
      !(f.price > 0) ||
      (f.base !== undefined && !(f.base > 0)) ||
      (f.minimum !== undefined && !(f.minimum >= 0))
    );
    if (bad) {
      this.priceEditError.set('Every price must be a number greater than 0.');
      return;
    }
    this.billingTariffs.update(list => list.map(t => ({
      ...t,
      rates: t.rates.map(r => ({ ...r, ...draft[r.id] })),
    })));
    this.storeRates(draft);
    this.editingPrices.set(false);
    this.priceEditError.set('');
    this.triggerToast('Prices updated. New prices apply to invoices issued from now on.');
  }

  resetPricesToDefault(): void {
    const draft: Record<string, BillingPriceFields> = {};
    for (const t of this.defaultBillingTariffs) {
      for (const r of t.rates) draft[r.id] = { price: r.price, base: r.base, minimum: r.minimum };
    }
    this.priceDraft.set(draft);
    this.priceEditError.set('');
  }

  /** The rate as shown: the saved one, or the draft while editing. */
  effectiveRate(r: BillingRate): BillingRate {
    return this.editingPrices() ? { ...r, ...this.priceDraft()[r.id] } : r;
  }

  rateLabel(r: BillingRate): string {
    const e = this.effectiveRate(r);
    if (e.base !== undefined) {
      return `${this.naira(e.base)} base + ${this.naira(e.price)} / ${e.unit}`;
    }
    const min = e.minimum ? ` (min ${this.naira(e.minimum)})` : '';
    return `${this.naira(e.price)} / ${e.unit}${min}`;
  }

  rateExample(r: BillingRate): string {
    const e = this.effectiveRate(r);
    if (![e.price, e.base ?? 0, e.minimum ?? 0].every(Number.isFinite)) return '—';
    const qty = e.exampleQty.toLocaleString('en-NG');
    if (e.base !== undefined) {
      const included = e.includedQty ?? 0;
      const extra = Math.max(0, e.exampleQty - included);
      const total = e.base + extra * e.price;
      return `${this.naira(e.base)} + (${qty} − ${included.toLocaleString('en-NG')}) × ${this.naira(e.price)} = ${this.naira(total)} / ${e.per}`;
    }
    const raw = Math.round(e.exampleQty * e.price);
    const total = Math.max(raw, e.minimum ?? 0);
    const minNote = total > raw ? ` → minimum ${this.naira(total)}` : '';
    return `${qty} ${e.exampleUnit} × ${this.naira(e.price)} = ${this.naira(raw)}${minNote} / ${e.per}`;
  }

  private withSavedRates(tariffs: BillingTariff[]): BillingTariff[] {
    const saved = this.readStoredRates();
    if (!saved) return tariffs;
    return tariffs.map(t => ({
      ...t,
      rates: t.rates.map(r => (saved[r.id] ? { ...r, ...saved[r.id] } : r)),
    }));
  }

  // Prices are kept in this browser only until there is a backend to save them to.
  private readStoredRates(): Record<string, BillingPriceFields> | null {
    try {
      if (typeof localStorage === 'undefined') return null;
      const raw = localStorage.getItem(this.ratesStorageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private storeRates(rates: Record<string, BillingPriceFields>): void {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(this.ratesStorageKey, JSON.stringify(rates));
    } catch {
      /* storage unavailable: prices still apply for this session */
    }
  }

  /** Recent invoices (sample data matching the customer accounts and the price list above). */
  invoices = signal<BillingInvoice[]>(this.data.invoices);

  invoiceCategoryFilter = signal<'All' | BillingCategory>('All');
  invoiceStatusFilter = signal<'All' | BillingInvoice['status']>('All');
  invoiceSearchQuery = signal<string>('');
  readonly invoiceStatuses: BillingInvoice['status'][] = ['Paid', 'Part-paid', 'Pending', 'Overdue'];

  filteredInvoices = computed(() => {
    const cat = this.invoiceCategoryFilter();
    const status = this.invoiceStatusFilter();
    const q = this.invoiceSearchQuery().toLowerCase().trim();
    return this.invoices().filter(inv =>
      (cat === 'All' || inv.category === cat) &&
      (status === 'All' || inv.status === status) &&
      (!q || [inv.invoiceNo, inv.customerName, inv.accountNumber, inv.service, inv.breakdown, inv.method]
        .some(v => v.toLowerCase().includes(q)))
    );
  });

  invoicesPager = new TablePager(this.filteredInvoices);

  // ==========================================
  // SERVICE AREAS (customer locations by LGA)
  // ==========================================

  /** "Eti-Osa (Victoria Island / Lekki)" -> "Eti-Osa" */
  lgaName(lga: string): string {
    return lga.split(' (')[0].trim();
  }

  /** "Eti-Osa (Victoria Island / Lekki)" -> "Victoria Island / Lekki" */
  lgaDistrict(lga: string): string {
    const m = lga.match(/\(([^)]*)\)/);
    return m ? m[1] : '';
  }

  serviceAreas = computed(() => {
    const groups = new Map<string, { name: string; locations: number; active: number }>();
    for (const c of this.customers()) {
      const name = this.lgaName(c.lga);
      const g = groups.get(name) ?? { name, locations: 0, active: 0 };
      g.locations++;
      if (c.status === 'Active') g.active++;
      groups.set(name, g);
    }
    return [...groups.values()].sort((a, b) => b.locations - a.locations);
  });

  locationAreaFilter = signal<string>('All');
  locationCategoryFilter = signal<string>('All');
  locationSearchQuery = signal<string>('');

  filteredLocations = computed(() => {
    const area = this.locationAreaFilter();
    const cat = this.locationCategoryFilter();
    const q = this.locationSearchQuery().toLowerCase().trim();
    return this.customers().filter(c =>
      (area === 'All' || this.lgaName(c.lga) === area) &&
      (cat === 'All' || c.category === cat) &&
      (!q || [c.address, c.lga, c.name, c.servicePlan, c.pickupFrequency, c.accountNumber]
        .some(v => v.toLowerCase().includes(q)))
    );
  });

  locationsPager = new TablePager(this.filteredLocations);

  setLocationAreaFilter(area: string): void {
    this.locationAreaFilter.set(this.locationAreaFilter() === area ? 'All' : area);
    this.locationsPager.reset();
  }

  setLocationCategoryFilter(cat: string): void {
    this.locationCategoryFilter.set(cat);
    this.locationsPager.reset();
  }

  billingSummary = computed(() => {
    const list = this.invoices();
    const sum = (xs: BillingInvoice[], f: (i: BillingInvoice) => number) => xs.reduce((t, i) => t + f(i), 0);
    const overdue = list.filter(i => i.status === 'Overdue');
    return {
      invoiced: sum(list, i => i.amount),
      invoiceCount: list.length,
      collected: sum(list, i => i.paid),
      outstanding: sum(list, i => i.amount - i.paid),
      overdue: sum(overdue, i => i.amount - i.paid),
      overdueCount: overdue.length,
    };
  });

  /** Total invoiced per category, shown on the price-list tabs. */
  invoicedByCategory = computed(() => {
    const totals: Partial<Record<BillingCategory, number>> = {};
    for (const inv of this.invoices()) totals[inv.category] = (totals[inv.category] ?? 0) + inv.amount;
    return totals;
  });

  naira(value: number): string {
    return '₦' + value.toLocaleString('en-NG');
  }

  billingCategoryName(key: BillingCategory): string {
    return this.billingTariffs().find(t => t.key === key)?.name ?? key;
  }

  setInvoiceCategoryFilter(cat: 'All' | BillingCategory): void {
    this.invoiceCategoryFilter.set(cat);
    this.invoicesPager.reset();
  }

  setInvoiceStatusFilter(status: 'All' | BillingInvoice['status']): void {
    this.invoiceStatusFilter.set(status);
    this.invoicesPager.reset();
  }

  invoiceCategoryCounts = computed(() => {
    const list = this.invoices();
    return {
      All: list.length,
      HOUSEHOLD: list.filter(i => i.category === 'HOUSEHOLD').length,
      BUSINESS: list.filter(i => i.category === 'BUSINESS').length,
      OCCASIONAL: list.filter(i => i.category === 'OCCASIONAL').length,
      GENERAL: list.filter(i => i.category === 'GENERAL').length,
    };
  });

  invoiceStatusCounts = computed(() => {
    const list = this.invoices();
    return {
      All: list.length,
      Paid: list.filter(i => i.status === 'Paid').length,
      'Part-paid': list.filter(i => i.status === 'Part-paid').length,
      Pending: list.filter(i => i.status === 'Pending').length,
      Overdue: list.filter(i => i.status === 'Overdue').length,
    };
  });

  resetInvoiceFilters(): void {
    this.invoiceCategoryFilter.set('All');
    this.invoiceStatusFilter.set('All');
    this.invoiceSearchQuery.set('');
    this.invoicesPager.reset();
  }

  downloadInvoiceReceipt(inv: BillingInvoice): void {
    this.triggerToast(`Receipt for ${inv.invoiceNo} (${inv.customerName}) is ready to download.`);
  }

  sendInvoiceReminder(inv: BillingInvoice): void {
    this.triggerToast(`Payment reminder sent to ${inv.customerName} for ${inv.invoiceNo} (${this.naira(inv.amount - inv.paid)} due).`);
  }
  // ---- Invoice multi-select & bulk actions ----
  selectedInvoiceIds = signal<ReadonlySet<string>>(new Set());

  selectedInvoices = computed(() => {
    const ids = this.selectedInvoiceIds();
    return this.invoices().filter(i => ids.has(i.id));
  });

  /** Breakdown of the selection, used to enable/label the bulk buttons. */
  selectionSummary = computed(() => {
    const list = this.selectedInvoices();
    const unpaid = list.filter(i => i.status !== 'Paid');
    return {
      count: list.length,
      unpaidCount: unpaid.length,
      paidCount: list.length - unpaid.length,
      outstanding: unpaid.reduce((t, i) => t + (i.amount - i.paid), 0),
    };
  });

  allPageInvoicesSelected = computed(() => {
    const rows = this.invoicesPager.rows();
    const ids = this.selectedInvoiceIds();
    return rows.length > 0 && rows.every(r => ids.has(r.id));
  });

  somePageInvoicesSelected = computed(() => {
    const ids = this.selectedInvoiceIds();
    return this.invoicesPager.rows().some(r => ids.has(r.id));
  });

  /** True when every invoice matching the current filters is selected. */
  allFilteredInvoicesSelected = computed(() => {
    const ids = this.selectedInvoiceIds();
    const list = this.filteredInvoices();
    return list.length > 0 && list.every(i => ids.has(i.id));
  });

  isInvoiceSelected(id: string): boolean {
    return this.selectedInvoiceIds().has(id);
  }

  toggleInvoiceSelection(id: string): void {
    this.selectedInvoiceIds.update(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  toggleSelectPageInvoices(): void {
    const rows = this.invoicesPager.rows();
    const selectAll = !this.allPageInvoicesSelected();
    this.selectedInvoiceIds.update(prev => {
      const next = new Set(prev);
      for (const r of rows) {
        if (selectAll) next.add(r.id); else next.delete(r.id);
      }
      return next;
    });
  }

  selectAllFilteredInvoices(): void {
    this.selectedInvoiceIds.set(new Set(this.filteredInvoices().map(i => i.id)));
  }

  clearInvoiceSelection(): void {
    this.selectedInvoiceIds.set(new Set());
  }

  bulkMarkInvoicesPaid(): void {
    const ids = new Set(this.selectedInvoices().filter(i => i.status !== 'Paid').map(i => i.id));
    if (!ids.size) return;
    this.invoices.update(list => list.map(i => (ids.has(i.id) ? { ...i, paid: i.amount, status: 'Paid' } : i)));
    this.triggerToast(`${ids.size} ${ids.size === 1 ? 'invoice' : 'invoices'} marked as paid.`);
    this.clearInvoiceSelection();
  }

  bulkSendInvoiceReminders(): void {
    const { unpaidCount, outstanding } = this.selectionSummary();
    if (!unpaidCount) return;
    this.triggerToast(`Payment reminders sent for ${unpaidCount} unpaid ${unpaidCount === 1 ? 'invoice' : 'invoices'} (${this.naira(outstanding)} outstanding).`);
    this.clearInvoiceSelection();
  }

  bulkDownloadInvoiceReceipts(): void {
    const { paidCount } = this.selectionSummary();
    if (!paidCount) return;
    this.triggerToast(`${paidCount} ${paidCount === 1 ? 'receipt is' : 'receipts are'} ready to download.`);
  }

  exportSelectedInvoices(): void {
    const rows = this.selectedInvoices();
    if (!rows.length || typeof document === 'undefined') return;
    const header = ['Invoice', 'Customer', 'Account', 'Category', 'Service', 'Calculation', 'Amount (NGN)', 'Paid (NGN)', 'Period', 'Due date', 'Method', 'Status'];
    const cell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [header, ...rows.map(i => [
      i.invoiceNo, i.customerName, i.accountNumber, this.billingCategoryName(i.category), i.service,
      i.breakdown, i.amount, i.paid, i.period, i.dueDate, i.method, i.status,
    ])].map(r => r.map(cell).join(','));
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ecobin-invoices-${rows.length}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.triggerToast(`Exported ${rows.length} ${rows.length === 1 ? 'invoice' : 'invoices'} to CSV.`);
  }

  // Computed filtered list for Transactions
  filteredTransactions = computed(() => {
    let list = this.transactions();
    const query = this.tableSearchQuery().toLowerCase().trim();
    const status = this.tableStatusFilter();

    if (status !== 'All') {
      list = list.filter(t => t.status === status);
    }

    if (query) {
      list = list.filter(t =>
        t.reference.toLowerCase().includes(query) ||
        t.customerName.toLowerCase().includes(query) ||
        t.accountNumber.toLowerCase().includes(query) ||
        t.serviceType.toLowerCase().includes(query) ||
        t.paymentMethod.toLowerCase().includes(query) ||
        t.formattedAmount.toLowerCase().includes(query)
      );
    }

    return list;
  });

  // Computed filtered list for Collection Requests
  filteredRequests = computed(() => {
    let list = this.collectionRequests();
    const query = this.tableSearchQuery().toLowerCase().trim();
    const status = this.tableStatusFilter();

    if (status !== 'All') {
      list = list.filter(r => r.status === status);
    }

    if (query) {
      list = list.filter(r =>
        r.requestCode.toLowerCase().includes(query) ||
        r.customerName.toLowerCase().includes(query) ||
        r.wasteType.toLowerCase().includes(query) ||
        r.location.toLowerCase().includes(query) ||
        r.lga.toLowerCase().includes(query) ||
        (r.assignedCrew && r.assignedCrew.toLowerCase().includes(query))
      );
    }

    return list;
  });

  // Dashboard "Customers" tab: same list, narrowed by the dashboard table's search box
  dashboardCustomers = computed(() => {
    const query = this.tableSearchQuery().toLowerCase().trim();
    const list = this.filteredCustomers();
    if (!query) return list;
    return list.filter(c =>
      [c.name, c.accountNumber, c.contactPerson, c.address, c.lga, c.phone, c.email, c.servicePlan, c.subType ?? '']
        .some(v => v.toLowerCase().includes(query))
    );
  });

  // Active items total count
  currentTotal = computed(() => {
    const tab = this.activeTableTab();
    if (tab === 'transactions') return this.filteredTransactions().length;
    if (tab === 'customers') return this.dashboardCustomers().length;
    if (tab === 'requests') return this.filteredRequests().length;
    return this.filteredCrews().length;
  });

  // Total pages
  totalPages = computed(() => {
    return Math.max(1, Math.ceil(this.currentTotal() / this.pageSize()));
  });

  // Start & End index for pagination display
  startIndex = computed(() => {
    if (this.currentTotal() === 0) return 0;
    return (this.currentPage() - 1) * this.pageSize() + 1;
  });

  endIndex = computed(() => {
    return Math.min(this.currentPage() * this.pageSize(), this.currentTotal());
  });

  // Slices for paginated tables
  paginatedTransactions = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filteredTransactions().slice(start, start + this.pageSize());
  });

  paginatedCustomers = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.dashboardCustomers().slice(start, start + this.pageSize());
  });

  paginatedRequests = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filteredRequests().slice(start, start + this.pageSize());
  });

  paginatedCrews = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filteredCrews().slice(start, start + this.pageSize());
  });

  pagesList = computed(() => {
    const total = this.totalPages();
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  // Table Tabs & Pagination Handlers
  setTableTab(tab: 'transactions' | 'customers' | 'requests' | 'crews'): void {
    this.activeTableTab.set(tab);
    this.currentPage.set(1);
    this.tableSearchQuery.set('');
    this.tableStatusFilter.set('All');
  }

  setPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(1);
  }

  setTableStatusFilter(status: string): void {
    this.tableStatusFilter.set(status);
    this.currentPage.set(1);
  }

  downloadReceipt(txn: TransactionRecord): void {
    this.triggerToast(`Generating official receipt for ${txn.reference} (${txn.customerName})... Download ready.`);
  }

  dispatchRequest(req: CollectionRequestRecord): void {
    this.collectionRequests.update(prev =>
      prev.map(r => r.id === req.id ? { ...r, status: 'Dispatched', assignedCrew: 'EcoFleet Express (LKK-401-VI)' } : r)
    );
    this.triggerToast(`Crew dispatched for ${req.requestCode} (${req.customerName}).`);
  }

  // Action methods
  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.update(v => !v);
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }

  setSidebarItem(item: string): void {
    this.activeSidebarItem.set(item);
    if (item === 'Dashboard Overview') {
      this.activeSubTab.set('CREWS');
    } else if (item === 'Customers') {
      this.activeSubTab.set('CUSTOMERS');
    } else if (item === 'Fleet Management') {
      this.activeSubTab.set('CREWS');
    } else if (item === 'Collection Requests') {
      this.activeSubTab.set('MANIFESTS');
    } else if (item === 'Collection Schedule') {
      this.activeSubTab.set('WEIGHBRIDGE');
    }
    this.closeMobileSidebar();
  }

  toggleRoutesTree(): void {
    this.routesTreeExpanded.update(v => !v);
  }

  setViewMode(mode: 'table' | 'grid'): void {
    this.viewMode.set(mode);
  }

  setMainTab(tab: 'ROUTE DETAILS' | 'WASTE STREAMS' | 'SLA & COMPLIANCE'): void {
    this.activeMainTab.set(tab);
  }

  setSubTab(tab: 'CREWS' | 'MANIFESTS' | 'CUSTOMERS' | 'WEIGHBRIDGE' | 'COMPACTORS' | 'BINS' | 'CERTIFICATES' | 'ESG AUDIT'): void {
    this.activeSubTab.set(tab);
    if (tab === 'CUSTOMERS') {
      this.activeSidebarItem.set('Customers');
    } else if (tab === 'CREWS') {
      this.activeSidebarItem.set('Fleet Management');
    } else if (tab === 'MANIFESTS') {
      this.activeSidebarItem.set('Collection Requests');
    } else if (tab === 'WEIGHBRIDGE') {
      this.activeSidebarItem.set('Collection Schedule');
    }
  }

  // Customer Management Handlers
  setCustomerCategoryFilter(category: string): void {
    this.customerCategoryFilter.set(category);
  }

  setCustomerStatusFilter(status: string): void {
    this.customerStatusFilter.set(status);
  }

  openNewCustomerModal(): void {
    this.newCustomerModalOpen.set(true);
  }

  closeNewCustomerModal(): void {
    this.newCustomerModalOpen.set(false);
  }

  submitNewCustomer(): void {
    if (!this.newCustomerForm.name.trim()) {
      this.triggerToast('Please provide a customer or organization name.');
      return;
    }

    const initials = this.newCustomerForm.name
      .split(' ')
      .slice(0, 2)
      .map(w => w[0]?.toUpperCase() || '')
      .join('');

    const newCustomer: CustomerAccount = {
      id: `cst-${Date.now()}`,
      accountNumber: `ECB-CST-${Math.floor(1000 + Math.random() * 9000)}`,
      name: this.newCustomerForm.name.trim(),
      category: this.newCustomerForm.category,
      contactPerson: this.newCustomerForm.contactPerson || 'General Admin',
      phone: this.newCustomerForm.phone || '+234 800 000 0000',
      email: this.newCustomerForm.email || 'contact@client.ng',
      address: this.newCustomerForm.address || 'Lagos, Nigeria',
      lga: this.newCustomerForm.lga,
      servicePlan: this.newCustomerForm.servicePlan,
      pickupFrequency: this.newCustomerForm.pickupFrequency,
      binAllocation: this.newCustomerForm.binAllocation,
      monthlyTonnage: this.newCustomerForm.monthlyTonnage,
      esgTier: this.newCustomerForm.esgTier,
      status: 'Active',
      initials: initials || 'EC',
      initialBg: '#16a34a',
      lastPickupDate: 'Just registered',
      nextPickupDate: 'Scheduled next cycle'
    };

    this.customers.update(prev => [newCustomer, ...prev]);
    this.triggerToast(`Customer "${newCustomer.name}" registered successfully.`);
    this.closeNewCustomerModal();

    // Reset form
    this.newCustomerForm.name = '';
    this.newCustomerForm.contactPerson = '';
    this.newCustomerForm.phone = '';
    this.newCustomerForm.email = '';
    this.newCustomerForm.address = '';
  }

  viewCustomerDetails(customer: CustomerAccount): void {
    this.selectedCustomer.set(customer);
    this.customerDetailsModalOpen.set(true);
  }

  closeCustomerDetailsModal(): void {
    this.customerDetailsModalOpen.set(false);
    this.selectedCustomer.set(null);
  }

  scheduleExtraPickup(customer: CustomerAccount): void {
    this.triggerToast(`On-demand pickup dispatched for ${customer.name}. Hauler notified.`);
  }

  // ==========================================
  // CUSTOMER PAGE SERVICE REQUEST HANDLERS
  // ==========================================
  openRequestServiceModal(customer?: CustomerAccount, presetService?: string): void {
    if (customer) {
      this.selectedCustomerForService.set(customer);
      this.serviceRequestForm.customerId = customer.id;
      this.serviceRequestForm.customerName = customer.name;
      this.serviceRequestForm.category = customer.category;
      this.serviceRequestForm.serviceType = (presetService || customer.activeService || 'Weekly Cleaning') as any;
      this.serviceRequestForm.cleaningFrequency = presetService === 'Daily Cleaning' ? 'Daily' : 'Weekly';
    } else {
      this.selectedCustomerForService.set(null);
      this.serviceRequestForm.customerId = '';
      this.serviceRequestForm.customerName = '';
      this.serviceRequestForm.category = 'HOUSEHOLD';
      this.serviceRequestForm.serviceType = 'Weekly Cleaning';
      this.serviceRequestForm.cleaningFrequency = 'Weekly';
    }
    this.serviceRequestForm.preferredDate = 'Today, Immediate';
    this.serviceRequestForm.notes = '';
    this.requestServiceModalOpen.set(true);
  }

  closeRequestServiceModal(): void {
    this.requestServiceModalOpen.set(false);
    this.selectedCustomerForService.set(null);
  }

  submitCustomerServiceRequest(): void {
    if (!this.serviceRequestForm.customerName.trim()) {
      this.triggerToast('Please provide customer name.');
      return;
    }

    const newReq: OneOffCustomerRequest = {
      id: `req-once-${Date.now()}`,
      requestCode: `REQ-ONCE-${Math.floor(2000 + Math.random() * 8000)}`,
      customerName: this.serviceRequestForm.customerName,
      customerCategory: (this.serviceRequestForm.category === 'HOUSEHOLD' || this.serviceRequestForm.category === 'Residential' ? 'Household' :
        this.serviceRequestForm.category === 'BUSINESS' || this.serviceRequestForm.category === 'Commercial' || this.serviceRequestForm.category === 'Industrial' ? 'Business' :
        this.serviceRequestForm.category === 'OCCASIONAL' ? 'Occasional' : 'General'),
      isNewCustomer: false,
      requestType: 'On-Demand',
      serviceRequested: (this.serviceRequestForm.serviceType as any) || 'Weekly or Daily Cleaning',
      specificNeeds: this.serviceRequestForm.notes || `${this.serviceRequestForm.serviceType} booked from Customer console`,
      contactPhone: '+234 800 123 4567',
      locationAddress: 'Lagos Zone',
      zoneLga: 'Eti-Osa (Victoria Island / Lekki)',
      requestedDate: this.serviceRequestForm.preferredDate || 'Scheduled next cycle',
      preferredTime: 'Morning Shift',
      urgency: 'Normal',
      status: 'Pending',
      estimatedFee: '₦65,000'
    };

    this.oneOffRequests.update(prev => [newReq, ...prev]);
    this.triggerToast(`Request "${newReq.serviceRequested}" submitted for ${newReq.customerName}.`);
    this.closeRequestServiceModal();
  }

  // ==========================================
  // STAFF & DRIVERS HANDLERS
  // ==========================================
  setStaffSubTab(tab: 'staff' | 'drivers'): void {
    this.staffSubTab.set(tab);
  }

  setStaffGenderFilter(gender: string): void {
    this.staffGenderFilter.set(gender);
  }

  setStaffRoleFilter(role: string): void {
    this.staffRoleFilter.set(role);
  }

  setStaffLocationFilter(location: string): void {
    this.staffLocationFilter.set(location);
  }

  openAssignStaffModal(staff: CleaningStaffMember): void {
    this.selectedStaff.set(staff);
    this.assignStaffModalOpen.set(true);
  }

  closeAssignStaffModal(): void {
    this.assignStaffModalOpen.set(false);
    this.selectedStaff.set(null);
  }

  saveStaffAssignment(newLocation: string, supervisor?: string): void {
    const current = this.selectedStaff();
    if (!current) return;

    this.cleaningStaff.update(prev =>
      prev.map(s => s.id === current.id ? {
        ...s,
        assignedLocation: newLocation,
        assignedSupervisorName: supervisor || s.assignedSupervisorName,
        status: 'At Location'
      } : s)
    );

    this.triggerToast(`${current.name} reassigned to ${newLocation}. Supervisor notified.`);
    this.closeAssignStaffModal();
  }

  openAssignDriverModal(driver: DriverRecord): void {
    this.selectedDriver.set(driver);
    this.assignDriverModalOpen.set(true);
  }

  closeAssignDriverModal(): void {
    this.assignDriverModalOpen.set(false);
    this.selectedDriver.set(null);
  }

  saveDriverAssignment(location: string, supervisor: string): void {
    const current = this.selectedDriver();
    if (!current) return;

    this.drivers.update(prev =>
      prev.map(d => d.id === current.id ? {
        ...d,
        assignedLocation: location,
        assignedSupervisor: supervisor,
        status: 'On Site with Staff'
      } : d)
    );

    this.triggerToast(`Driver ${current.name} dispatched with cleaning crew to ${location}.`);
    this.closeAssignDriverModal();
  }

  // ==========================================
  // REQUEST (ONE-OFF / NEW CUSTOMERS) HANDLERS
  // ==========================================
  setRequestCategoryFilter(category: string): void {
    this.requestCategoryFilter.set(category);
  }

  setRequestStatusFilter(status: string): void {
    this.requestStatusFilter.set(status);
  }

  openNewOneOffRequestModal(): void {
    this.newOneOffRequestModalOpen.set(true);
  }

  closeNewOneOffRequestModal(): void {
    this.newOneOffRequestModalOpen.set(false);
  }

  submitOneOffRequest(): void {
    if (!this.newOneOffRequestForm.customerName.trim()) {
      this.triggerToast('Please enter customer name.');
      return;
    }

    const newReq: OneOffCustomerRequest = {
      id: `req-once-${Date.now()}`,
      requestCode: `REQ-ONCE-${Math.floor(2000 + Math.random() * 8000)}`,
      customerName: this.newOneOffRequestForm.customerName.trim(),
      customerCategory: this.newOneOffRequestForm.customerCategory,
      isNewCustomer: true,
      requestType: 'Once / New Customer',
      serviceRequested: this.newOneOffRequestForm.serviceRequested,
      specificNeeds: this.newOneOffRequestForm.specificNeeds || 'One-time on-demand service requested',
      contactPhone: this.newOneOffRequestForm.contactPhone || '+234 800 000 0000',
      locationAddress: this.newOneOffRequestForm.locationAddress || 'Lagos Address',
      zoneLga: this.newOneOffRequestForm.zoneLga,
      requestedDate: 'Today',
      preferredTime: 'Immediate',
      urgency: this.newOneOffRequestForm.urgency,
      status: 'Pending',
      estimatedFee: this.newOneOffRequestForm.estimatedFee
    };

    this.oneOffRequests.update(prev => [newReq, ...prev]);
    this.triggerToast(`New customer request ${newReq.requestCode} created successfully.`);
    this.closeNewOneOffRequestModal();

    // Reset form
    this.newOneOffRequestForm.customerName = '';
    this.newOneOffRequestForm.specificNeeds = '';
    this.newOneOffRequestForm.locationAddress = '';
    this.newOneOffRequestForm.contactPhone = '';
  }

  openAssignRequestModal(req: OneOffCustomerRequest): void {
    this.selectedOneOffRequest.set(req);
    this.assignRequestModalOpen.set(true);
  }

  closeAssignRequestModal(): void {
    this.assignRequestModalOpen.set(false);
    this.selectedOneOffRequest.set(null);
  }

  assignRequestPersonnel(driver: string, supervisor: string, truckPlate: string): void {
    const current = this.selectedOneOffRequest();
    if (!current) return;

    this.oneOffRequests.update(prev =>
      prev.map(r => r.id === current.id ? {
        ...r,
        assignedDriver: driver,
        assignedSupervisor: supervisor,
        assignedTruckPlate: truckPlate,
        assignedStaffCrew: 'LGA Field Crew',
        status: 'Staff & Driver Assigned'
      } : r)
    );

    this.triggerToast(`Staff & Driver assigned to ${current.requestCode}.`);
    this.closeAssignRequestModal();
  }

  dispatchOneOffRequest(req: OneOffCustomerRequest): void {
    this.oneOffRequests.update(prev =>
      prev.map(r => r.id === req.id ? { ...r, status: 'Dispatched' } : r)
    );
    this.triggerToast(`Dispatched crew and driver for ${req.requestCode} (${req.customerName}).`);
  }

  completeOneOffRequest(req: OneOffCustomerRequest): void {
    this.oneOffRequests.update(prev =>
      prev.map(r => r.id === req.id ? { ...r, status: 'Completed' } : r)
    );
    this.triggerToast(`Request ${req.requestCode} marked as completed!`);
  }

  // ==========================================
  // COLLECTION SCHEDULE HANDLERS
  // ==========================================
  setScheduleFrequencyFilter(freq: string): void {
    this.scheduleFrequencyFilter.set(freq);
  }

  setScheduleCategoryFilter(cat: string): void {
    this.scheduleCategoryFilter.set(cat);
  }

  openNewScheduleModal(): void {
    this.newScheduleModalOpen.set(true);
  }

  closeNewScheduleModal(): void {
    this.newScheduleModalOpen.set(false);
  }

  submitNewSchedule(): void {
    if (!this.newScheduleForm.clientName.trim()) {
      this.triggerToast('Please provide client name for schedule.');
      return;
    }

    const codePrefix = this.newScheduleForm.frequency === 'Every day' ? 'SCH-ED' :
      this.newScheduleForm.frequency === 'Every 2 days' ? 'SCH-2D' :
      this.newScheduleForm.frequency === 'Weekly' ? 'SCH-WK' : 'SCH-MO';

    const newSch: CollectionScheduleRecord = {
      id: `sch-${Date.now()}`,
      scheduleCode: `${codePrefix}-${Math.floor(100 + Math.random() * 900)}`,
      clientName: this.newScheduleForm.clientName.trim(),
      category: this.newScheduleForm.category,
      serviceType: this.newScheduleForm.serviceType,
      frequency: this.newScheduleForm.frequency,
      timeSlot: this.newScheduleForm.timeSlot,
      recurrenceDays: this.newScheduleForm.recurrenceDays,
      location: this.newScheduleForm.location || 'Lagos Address',
      lga: this.newScheduleForm.lga,
      assignedSupervisor: this.newScheduleForm.assignedSupervisor,
      assignedDriver: this.newScheduleForm.assignedDriver,
      assignedTruck: this.newScheduleForm.assignedTruck,
      staffCount: this.newScheduleForm.staffCount,
      nextRunDate: 'Tomorrow, Scheduled Cycle',
      status: 'Active'
    };

    this.schedules.update(prev => [newSch, ...prev]);
    this.triggerToast(`Recurring schedule "${newSch.scheduleCode}" registered successfully.`);
    this.closeNewScheduleModal();

    this.newScheduleForm.clientName = '';
    this.newScheduleForm.location = '';
  }

  toggleScheduleStatus(sch: CollectionScheduleRecord): void {
    const nextStatus = sch.status === 'Paused' ? 'Active' : 'Paused';
    this.schedules.update(prev =>
      prev.map(s => s.id === sch.id ? { ...s, status: nextStatus } : s)
    );
    this.triggerToast(`Schedule ${sch.scheduleCode} is now ${nextStatus}.`);
  }

  triggerAdHocRun(sch: CollectionScheduleRecord): void {
    this.triggerToast(`Ad-hoc sweep dispatched for ${sch.clientName} (${sch.scheduleCode}).`);
  }

  // ==========================================
  // FLEET MANAGEMENT HANDLERS
  // ==========================================
  setFleetMissionFilter(filter: string): void {
    this.fleetMissionFilter.set(filter);
  }

  setFleetStatusFilter(status: string): void {
    this.fleetStatusFilter.set(status);
  }

  openAssignFleetModal(truck: WasteTruckFleetRecord): void {
    this.selectedFleetTruck.set(truck);
    this.assignFleetModalOpen.set(true);
  }

  closeAssignFleetModal(): void {
    this.assignFleetModalOpen.set(false);
    this.selectedFleetTruck.set(null);
  }

  saveFleetAssignment(driver: string, supervisor: string, mission: any, customer: string, location: string): void {
    const current = this.selectedFleetTruck();
    if (!current) return;

    this.fleetTrucks.update(prev =>
      prev.map(t => t.id === current.id ? {
        ...t,
        assignedDriver: driver,
        assignedSupervisor: supervisor,
        assignmentMission: mission,
        assignedCustomerOrSite: customer,
        destinationLocation: location,
        status: 'Dispatched & On Route',
        statusType: 'active'
      } : t)
    );

    this.triggerToast(`Truck ${current.plateNumber} assigned to ${driver} for ${mission} at ${customer}.`);
    this.closeAssignFleetModal();
  }

  recallFleetTruck(truck: WasteTruckFleetRecord): void {
    this.fleetTrucks.update(prev =>
      prev.map(t => t.id === truck.id ? {
        ...t,
        status: 'In Depot / Available',
        statusType: 'available',
        destinationLocation: 'Central Depot - Ikeja'
      } : t)
    );
    this.triggerToast(`Truck ${truck.plateNumber} recalled to central depot.`);
  }

  toggleAvailableOnly(): void {
    this.availableOnly.update(v => !v);
  }

  toggleSave(card: HaulerCrewCard): void {
    this.crews.update(prev =>
      prev.map(c => c.id === card.id ? { ...c, saved: !c.saved } : c)
    );
    this.triggerToast(card.saved ? `Removed ${card.name} from saved fleet` : `Saved ${card.name} to priority fleet roster`);
  }

  toggleDispatch(card: HaulerCrewCard): void {
    this.crews.update(prev =>
      prev.map(c => c.id === card.id ? { ...c, dispatched: !c.dispatched } : c)
    );
    this.triggerToast(card.dispatched ? `Recalled dispatch for ${card.name}` : `Route manifest dispatched to ${card.name}`);
  }

  triggerToast(message: string): void {
    this.toastMessage.set(message);
    setTimeout(() => {
      this.toastMessage.set(null);
    }, 3500);
  }

  // ==========================================
  // NOTIFICATIONS & OPERATIONAL ALERT CENTER
  // ==========================================
  adminNotifications = signal<AdminNotification[]>(this.data.adminNotifications);

  notificationCategoryFilter = signal<string>('All');
  notificationSeverityFilter = signal<string>('All');
  notificationStatusFilter = signal<'All' | 'Unread' | 'Read'>('All');
  notificationSearchQuery = signal<string>('');
  selectedNotificationIds = signal<string[]>([]);
  broadcastModalOpen = signal<boolean>(false);
  selectedNotificationDetails = signal<AdminNotification | null>(null);

  broadcastForm = {
    title: '',
    message: '',
    targetAudience: 'All Residents & Commercial Accounts',
    channel: 'In-App + SMS Dispatch',
    severity: 'warning' as 'critical' | 'warning' | 'info' | 'success',
    zone: 'All Lagos Zones'
  };

  filteredAdminNotifications = computed(() => {
    let list = this.adminNotifications();
    const cat = this.notificationCategoryFilter();
    const sev = this.notificationSeverityFilter();
    const status = this.notificationStatusFilter();
    const query = this.notificationSearchQuery().trim().toLowerCase();

    if (cat !== 'All') {
      list = list.filter(n => n.category === cat);
    }

    if (sev !== 'All') {
      list = list.filter(n => n.severity === sev);
    }

    if (status === 'Unread') {
      list = list.filter(n => !n.read);
    } else if (status === 'Read') {
      list = list.filter(n => n.read);
    }

    if (query) {
      list = list.filter(n =>
        n.title.toLowerCase().includes(query) ||
        n.message.toLowerCase().includes(query) ||
        (n.targetEntity && n.targetEntity.toLowerCase().includes(query)) ||
        (n.zone && n.zone.toLowerCase().includes(query)) ||
        (n.source && n.source.toLowerCase().includes(query))
      );
    }

    return list;
  });

  unreadNotificationsCount = computed(() => this.adminNotifications().filter(n => !n.read).length);
  criticalNotificationsCount = computed(() => this.adminNotifications().filter(n => n.severity === 'critical' && !n.read).length);
  totalBroadcastsCount = computed(() => this.adminNotifications().filter(n => n.category === 'Broadcasts & ESG').length);

  recentNotifications = computed(() => this.adminNotifications().slice(0, 4));

  categoryNotificationCounts = computed(() => {
    const list = this.adminNotifications();
    return {
      all: list.length,
      fleet: list.filter(n => n.category === 'Fleet & Telemetry').length,
      requests: list.filter(n => n.category === 'Collection Requests').length,
      billing: list.filter(n => n.category === 'Billing & Invoices').length,
      broadcasts: list.filter(n => n.category === 'Broadcasts & ESG').length,
      system: list.filter(n => n.category === 'System Alerts').length
    };
  });

  notificationsPager = new TablePager(this.filteredAdminNotifications);

  openNewRouteModal(): void {
    this.newRouteModalOpen.set(true);
  }

  closeNewRouteModal(): void {
    this.newRouteModalOpen.set(false);
  }

  openTeamModal(): void {
    this.teamModalOpen.set(true);
  }

  closeTeamModal(): void {
    this.teamModalOpen.set(false);
  }

  toggleNotifications(): void {
    this.notificationsOpen.update(v => !v);
  }

  openFilterModal(): void {
    this.filterModalOpen.set(true);
  }

  closeFilterModal(): void {
    this.filterModalOpen.set(false);
  }

  // ==========================================
  // NOTIFICATION MANAGEMENT METHODS
  // ==========================================

  setNotificationCategoryFilter(cat: string): void {
    this.notificationCategoryFilter.set(cat);
    this.notificationsPager.reset();
  }

  setNotificationSeverityFilter(sev: string): void {
    this.notificationSeverityFilter.set(sev);
    this.notificationsPager.reset();
  }

  setNotificationStatusFilter(status: 'All' | 'Unread' | 'Read'): void {
    this.notificationStatusFilter.set(status);
    this.notificationsPager.reset();
  }

  toggleNotificationRead(id: string): void {
    this.adminNotifications.update(prev =>
      prev.map(n => n.id === id ? { ...n, read: !n.read } : n)
    );
  }

  markAllNotificationsAsRead(): void {
    this.adminNotifications.update(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
    this.triggerToast('All notifications marked as read.');
  }

  deleteNotification(id: string): void {
    this.adminNotifications.update(prev => prev.filter(n => n.id !== id));
    this.selectedNotificationIds.update(prev => prev.filter(item => item !== id));
    this.triggerToast('Notification removed from alert feed.');
  }

  toggleSelectNotification(id: string): void {
    this.selectedNotificationIds.update(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  }

  isNotificationSelected(id: string): boolean {
    return this.selectedNotificationIds().includes(id);
  }

  toggleSelectAllNotifications(): void {
    const paged = this.notificationsPager.rows();
    const currentSelected = this.selectedNotificationIds();
    const allPagedSelected = paged.length > 0 && paged.every((item: AdminNotification) => currentSelected.includes(item.id));

    if (allPagedSelected) {
      const pagedIds = new Set(paged.map((p: AdminNotification) => p.id));
      this.selectedNotificationIds.update(prev => prev.filter(id => !pagedIds.has(id)));
    } else {
      const combined = new Set([...currentSelected, ...paged.map((p: AdminNotification) => p.id)]);
      this.selectedNotificationIds.set(Array.from(combined));
    }
  }

  areAllNotificationsSelected(): boolean {
    const paged = this.notificationsPager.rows();
    if (paged.length === 0) return false;
    const currentSelected = new Set(this.selectedNotificationIds());
    return paged.every((item: AdminNotification) => currentSelected.has(item.id));
  }

  bulkMarkAsRead(): void {
    const selected = new Set(this.selectedNotificationIds());
    if (selected.size === 0) return;

    this.adminNotifications.update(prev =>
      prev.map(n => selected.has(n.id) ? { ...n, read: true } : n)
    );
    this.triggerToast(`Marked ${selected.size} notifications as read.`);
    this.selectedNotificationIds.set([]);
  }

  bulkDeleteNotifications(): void {
    const selected = new Set(this.selectedNotificationIds());
    if (selected.size === 0) return;

    this.adminNotifications.update(prev => prev.filter(n => !selected.has(n.id)));
    this.triggerToast(`Deleted ${selected.size} notifications.`);
    this.selectedNotificationIds.set([]);
  }

  openBroadcastModal(): void {
    this.broadcastForm = {
      title: '',
      message: '',
      targetAudience: 'All Residents & Commercial Accounts',
      channel: 'In-App + SMS Dispatch',
      severity: 'warning',
      zone: 'All Lagos Zones'
    };
    this.broadcastModalOpen.set(true);
  }

  closeBroadcastModal(): void {
    this.broadcastModalOpen.set(false);
  }

  submitBroadcast(): void {
    if (!this.broadcastForm.title.trim() || !this.broadcastForm.message.trim()) {
      this.triggerToast('Please provide both title and broadcast message.');
      return;
    }

    const newBroadcast: AdminNotification = {
      id: `broadcast-${Date.now()}`,
      title: this.broadcastForm.title.trim(),
      message: this.broadcastForm.message.trim(),
      category: 'Broadcasts & ESG',
      severity: this.broadcastForm.severity,
      timestamp: new Date().toISOString(),
      timeAgo: 'Just now',
      targetEntity: this.broadcastForm.targetAudience,
      zone: this.broadcastForm.zone,
      read: false,
      pinned: true,
      actionRequired: false,
      actionLabel: 'Broadcast Active',
      actionType: 'resolve',
      source: `Admin Dispatch (${this.broadcastForm.channel})`
    };

    this.adminNotifications.update(prev => [newBroadcast, ...prev]);
    this.closeBroadcastModal();
    this.triggerToast(`Announcement broadcasted to ${this.broadcastForm.targetAudience}.`);
  }

  viewNotificationDetails(n: AdminNotification): void {
    this.selectedNotificationDetails.set(n);
    if (!n.read) {
      this.toggleNotificationRead(n.id);
    }
  }

  closeNotificationDetails(): void {
    this.selectedNotificationDetails.set(null);
  }

  handleNotificationAction(n: AdminNotification): void {
    if (n.actionType === 'dispatch') {
      this.setSidebarItem('Fleet Management');
      this.triggerToast(`Routing to Fleet Management for: ${n.targetEntity || n.title}`);
    } else if (n.actionType === 'view_invoice') {
      this.setSidebarItem('Payments & Billing');
      this.triggerToast(`Opening Invoices ledger for: ${n.targetEntity || n.title}`);
    } else if (n.actionType === 'telemetry') {
      this.setSidebarItem('Fleet Management');
      this.triggerToast(`Inspecting telemetry sensors for ${n.targetEntity}`);
    } else {
      this.toggleNotificationRead(n.id);
      this.triggerToast(`Alert acknowledged: ${n.title}`);
    }
  }
}
