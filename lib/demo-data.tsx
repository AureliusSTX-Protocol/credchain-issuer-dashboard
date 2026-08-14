"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type MemberStatus = "active" | "expiring" | "revoked";

export type Community = {
  id: string;
  name: string;
  handle: string;
  description: string;
  color: string;
  members: number;
  activeToday: number;
  roles: number;
  admin: string;
  createdAt: string;
};

export type Membership = {
  id: string;
  name: string;
  wallet: string;
  communityId: string;
  role: string;
  status: MemberStatus;
  expiresAt: string | null;
  updatedAt: string;
};

export type Activity = {
  id: string;
  kind: "grant" | "revoke" | "update" | "community";
  title: string;
  detail: string;
  time: string;
  communityId: string;
};

export type VerificationPreset = {
  communityId: string;
  wallet: string;
};

export const DEMO_WALLET = "GA46M2SD7I2GYUNS6Q7XU7YFJVE2B5QVWB5YLUBD7SSJ4BJL6OR6JGQE";
export const RECORDING_COMMUNITY_ID = "demo";
export const RECORDING_MEMBER_WALLET = "GDUN2ZGY4CBGYTJLOI42PWQP7YDSFQWVNTQDBBDPXQHDCNRI6HYZZGMM";

const defaultCommunities: Community[] = [
  {
    id: "01",
    name: "Orbit Collective",
    handle: "orbit",
    description: "A member-led studio for people building useful things on Stellar.",
    color: "violet",
    members: 246,
    activeToday: 38,
    roles: 4,
    admin: "GAX4...V3KM",
    createdAt: "May 14, 2026",
  },
  {
    id: "02",
    name: "Stellar Builder House",
    handle: "builder-house",
    description: "Private access for builders, workshop attendees, and contributors.",
    color: "lime",
    members: 89,
    activeToday: 17,
    roles: 3,
    admin: "GAX4...V3KM",
    createdAt: "June 02, 2026",
  },
  {
    id: "03",
    name: "Signal Sessions",
    handle: "signal",
    description: "A curated community for weekly research conversations and demos.",
    color: "coral",
    members: 64,
    activeToday: 12,
    roles: 2,
    admin: "G7DP...8LQZ",
    createdAt: "June 28, 2026",
  },
];

const defaultMemberships: Membership[] = [
  { id: "m1", name: "Maya Chen", wallet: "GBN5...9YPN", communityId: "01", role: "Contributor", status: "active", expiresAt: null, updatedAt: "2 min ago" },
  { id: "m2", name: "Jon Bell", wallet: "GCAR...X2NQ", communityId: "01", role: "Moderator", status: "active", expiresAt: null, updatedAt: "18 min ago" },
  { id: "m3", name: "Amara Nwosu", wallet: "GDL9...K8MV", communityId: "01", role: "Member", status: "expiring", expiresAt: "Aug 18, 2026", updatedAt: "1 hr ago" },
  { id: "m4", name: "Jules Park", wallet: "GCP2...4TWR", communityId: "02", role: "Workshop", status: "active", expiresAt: "Sep 01, 2026", updatedAt: "3 hrs ago" },
  { id: "m5", name: "Eli Wright", wallet: "GDE8...6PZT", communityId: "02", role: "Member", status: "revoked", expiresAt: null, updatedAt: "Yesterday" },
];

const defaultActivity: Activity[] = [
  { id: "a1", kind: "grant", title: "Maya Chen received Contributor", detail: "Orbit Collective", time: "2 min ago", communityId: "01" },
  { id: "a2", kind: "update", title: "Amara Nwosu expires in 10 days", detail: "Orbit Collective", time: "1 hr ago", communityId: "01" },
  { id: "a3", kind: "grant", title: "Jules Park joined the workshop", detail: "Stellar Builder House", time: "3 hrs ago", communityId: "02" },
  { id: "a4", kind: "revoke", title: "Access revoked for Eli Wright", detail: "Stellar Builder House", time: "Yesterday", communityId: "02" },
];

type DemoWorkspace = {
  communities: Community[];
  memberships: Membership[];
  activity: Activity[];
  createCommunity: (name: string, description: string) => Community;
  grantRole: (member: Omit<Membership, "id" | "updatedAt" | "status">) => void;
  revokeRole: (membershipId: string) => void;
  findMembership: (communityId: string, wallet: string) => Membership | undefined;
  resetWorkspace: () => void;
  verificationPreset: VerificationPreset | null;
  setVerificationPreset: (preset: VerificationPreset | null) => void;
};

const DemoWorkspaceContext = createContext<DemoWorkspace | null>(null);

export function DemoWorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [communities, setCommunities] = useState(defaultCommunities);
  const [memberships, setMemberships] = useState(defaultMemberships);
  const [activity, setActivity] = useState(defaultActivity);
  const [hydrated, setHydrated] = useState(false);
  const [verificationPreset, setVerificationPreset] = useState<VerificationPreset | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("stellarpass-demo-workspace");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Pick<DemoWorkspace, "communities" | "memberships" | "activity">;
        setCommunities(parsed.communities || defaultCommunities);
        setMemberships(parsed.memberships || defaultMemberships);
        setActivity(parsed.activity || defaultActivity);
      } catch {
        window.localStorage.removeItem("stellarpass-demo-workspace");
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      "stellarpass-demo-workspace",
      JSON.stringify({ communities, memberships, activity }),
    );
  }, [activity, communities, hydrated, memberships]);

  function createCommunity(name: string, description: string): Community {
    const community: Community = {
      id: RECORDING_COMMUNITY_ID,
      name,
      handle: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      description,
      color: ["violet", "lime", "coral"][communities.length % 3],
      members: 0,
      activeToday: 0,
      roles: 1,
      admin: DEMO_WALLET,
      createdAt: "Just now",
    };
    setCommunities((current) => [community, ...current.filter((item) => item.id !== RECORDING_COMMUNITY_ID)]);
    setMemberships((current) => current.filter((item) => item.communityId !== RECORDING_COMMUNITY_ID));
    setActivity((current) => [
      { id: `a-${Date.now()}`, kind: "community", title: `${name} was created`, detail: "Demo workspace", time: "Just now", communityId: RECORDING_COMMUNITY_ID },
      ...current,
    ]);
    return community;
  }

  function grantRole(member: Omit<Membership, "id" | "updatedAt" | "status">) {
    const membership: Membership = {
      ...member,
      id: `m-${Date.now()}`,
      status: "active",
      updatedAt: "Just now",
    };
    setMemberships((current) => [membership, ...current]);
    setCommunities((current) => current.map((community) => (
      community.id === member.communityId ? { ...community, members: community.members + 1, activeToday: community.activeToday + 1 } : community
    )));
    const community = communities.find((item) => item.id === member.communityId);
    setActivity((current) => [
      { id: `a-${Date.now()}`, kind: "grant", title: `${member.name} received ${member.role}`, detail: community?.name || "Community", time: "Just now", communityId: member.communityId },
      ...current,
    ]);
  }

  function revokeRole(membershipId: string) {
    const member = memberships.find((item) => item.id === membershipId);
    if (!member || member.status === "revoked") return;
    setMemberships((current) => current.map((item) => item.id === membershipId ? { ...item, status: "revoked", updatedAt: "Just now" } : item));
    setActivity((current) => [
      { id: `a-${Date.now()}`, kind: "revoke", title: `Access revoked for ${member.name}`, detail: communities.find((item) => item.id === member.communityId)?.name || "Community", time: "Just now", communityId: member.communityId },
      ...current,
    ]);
  }

  function findMembership(communityId: string, wallet: string) {
    return memberships.find((membership) => (
      membership.communityId === communityId && membership.wallet.toLowerCase() === wallet.trim().toLowerCase()
    ));
  }

  function resetWorkspace() {
    window.localStorage.removeItem("stellarpass-demo-workspace");
    setCommunities(defaultCommunities);
    setMemberships(defaultMemberships);
    setActivity(defaultActivity);
  }

  return (
    <DemoWorkspaceContext.Provider value={{ communities, memberships, activity, createCommunity, grantRole, revokeRole, findMembership, resetWorkspace, verificationPreset, setVerificationPreset }}>
      {children}
    </DemoWorkspaceContext.Provider>
  );
}

export function useDemoWorkspace() {
  const workspace = useContext(DemoWorkspaceContext);
  if (!workspace) throw new Error("useDemoWorkspace must be used inside DemoWorkspaceProvider");
  return workspace;
}
