"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Truck,
  Plus,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  StatCard,
  StatusPill,
  Modal,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getStaffMembers, addStaffMember, StaffMember } from "@/lib/services/admin";
import { getAdminNavItems } from "@/components/features/admin/adminNav";

export default function AdminStaffPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Staff Form State
  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    phone: "",
    zone: "Bengaluru North (Hebbal / Yelahanka / Peenya)",
    vehicle_type: "Electric Cargo Van (Tata Ace EV)",
    vehicle_no: "KA-04-EV-9921",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    const list = await getStaffMembers();
    setStaffList(list);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name.trim() || !newStaff.email.trim() || !newStaff.phone.trim()) {
      toast.error("Validation Error", "Please fill in all required staff fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await addStaffMember(newStaff);
      toast.success("Staff Enrolled", `${newStaff.name} added as field collection logistics agent.`);
      setIsAddModalOpen(false);
      setNewStaff({
        name: "",
        email: "",
        phone: "",
        zone: "Bengaluru North (Hebbal / Yelahanka / Peenya)",
        vehicle_type: "Electric Cargo Van (Tata Ace EV)",
        vehicle_no: "",
      });
      loadData();
    } catch (err) {
      toast.error("Failed to add staff", "An error occurred while enrolling staff.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredStaff = staffList.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.vehicle_no.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems = getAdminNavItems();

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Platform Administrator"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Dr. Vikram Seth",
        email: user?.email || "admin@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Admin Console", href: "/admin/dashboard" },
        { label: "Collection Staff" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Logistics & Field Fleet Roster
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Collection Staff & Vehicles
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Manage field personnel, assign geographic route coverage zones, inspect active workloads, and enroll collection drivers.
            </p>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Enroll Staff Member
          </Button>
        </div>

        {/* Fleet StatCards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Enrolled Staff"
            value={staffList.length}
            sublabel="Field & Hub personnel"
            icon={<UserCheck className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Active Route Vans"
            value={staffList.filter((s) => s.is_active).length}
            sublabel="Clean EV & hybrid cargo"
            icon={<Truck className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Pickups in Active Transit"
            value={staffList.reduce((acc, s) => acc + s.active_pickups_count, 0)}
            sublabel="Doorstep routes underway"
            icon={<Clock className="w-4 h-4 text-signal" />}
          />
          <StatCard
            label="Lifetime Doorstep Handhelds"
            value={staffList.reduce((acc, s) => acc + s.completed_pickups_count, 0)}
            sublabel="Successfully received at Hub"
            icon={<CheckCircle2 className="w-4 h-4 text-forest-700" />}
          />
        </div>

        {/* Search Bar */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 shadow-xs">
          <div className="relative max-w-md">
            <Input
              placeholder="Search by agent name, zone, or vehicle plate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs"
            />
          </div>
        </div>

        {/* Staff Roster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStaff.map((staff) => (
            <div
              key={staff.id}
              className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4 hover:border-sage-300 transition-all"
            >
              <div className="flex items-start justify-between pb-3 border-b border-sage-100">
                <div className="space-y-0.5">
                  <h3 className="font-display font-bold text-base text-charcoal-900">
                    {staff.name}
                  </h3>
                  <span className="text-xs text-charcoal-500 font-mono flex items-center gap-1">
                    <Mail className="w-3 h-3" /> {staff.email}
                  </span>
                  <span className="text-xs text-charcoal-500 font-mono flex items-center gap-1">
                    <Phone className="w-3 h-3" /> {staff.phone}
                  </span>
                </div>
                <StatusPill variant={staff.is_active ? "success" : "neutral"} size="sm">
                  {staff.is_active ? "Active" : "Off Duty"}
                </StatusPill>
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                    Operating Route Zone
                  </span>
                  <span className="text-charcoal-800 font-medium flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                    {staff.zone}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                    Assigned Vehicle & Fleet ID
                  </span>
                  <span className="text-charcoal-800 font-medium flex items-center gap-1 mt-0.5">
                    <Truck className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                    {staff.vehicle_type} (<strong className="font-mono">{staff.vehicle_no}</strong>)
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-sage-100 grid grid-cols-2 gap-2 text-xs font-mono bg-sage-50/60 p-2.5 rounded-lg">
                <div>
                  <span className="text-[10px] text-charcoal-400 block uppercase">Active Routes</span>
                  <span className="font-bold text-charcoal-900 text-sm">
                    {staff.active_pickups_count}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal-400 block uppercase">Completed</span>
                  <span className="font-bold text-forest-800 text-sm">
                    {staff.completed_pickups_count}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal: Enroll New Staff Member */}
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Enroll Collection Staff Member"
          description="Register a new doorstep logistics agent and assign vehicle & coverage territory."
          maxWidth="md"
        >
          <form onSubmit={handleAddStaff} className="space-y-4 pt-2">
            <Input
              label="Full Name *"
              placeholder="e.g. Ramesh Chandra"
              value={newStaff.name}
              onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                type="email"
                label="Email Address *"
                placeholder="ramesh.logistics@reloop.org"
                value={newStaff.email}
                onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                required
              />
              <Input
                label="Phone Number *"
                placeholder="+91 98450 11223"
                value={newStaff.phone}
                onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                required
              />
            </div>

            <Select
              label="Assigned Operating Zone *"
              options={[
                { value: "Bengaluru East (Indiranagar / Koramangala)", label: "Bengaluru East (Indiranagar / Koramangala)" },
                { value: "Bengaluru South (Jayanagar / JP Nagar / HSR)", label: "Bengaluru South (Jayanagar / JP Nagar / HSR)" },
                { value: "Bengaluru North (Hebbal / Yelahanka / Peenya)", label: "Bengaluru North (Hebbal / Yelahanka / Peenya)" },
                { value: "Bengaluru West (Rajajinagar / Malleshwaram)", label: "Bengaluru West (Rajajinagar / Malleshwaram)" },
                { value: "Central Sorting Hub (Peenya Bay 1-4)", label: "Central Sorting Hub (Peenya Bay 1-4)" },
              ]}
              value={newStaff.zone}
              onChange={(e) => setNewStaff({ ...newStaff, zone: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Vehicle Model *"
                placeholder="e.g. Tata Ace EV Cargo"
                value={newStaff.vehicle_type}
                onChange={(e) => setNewStaff({ ...newStaff, vehicle_type: e.target.value })}
                required
              />
              <Input
                label="Plate / Registration No *"
                placeholder="e.g. KA-04-EV-9921"
                value={newStaff.vehicle_no}
                onChange={(e) => setNewStaff({ ...newStaff, vehicle_no: e.target.value })}
                required
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={isSubmitting}>
                Enroll Agent
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardShell>
  );
}

