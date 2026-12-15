"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { AlertCircle, LogOut, RefreshCw, Trash2 } from "lucide-react";
import { getFirebaseAuth, getFirebaseDb } from "@/lib/firebase";
import { SITE_CONFIG } from "@/config/site";
import { TextField } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";

interface EnquiryRow {
  id: string;
  name: string;
  phone: string;
  email: string;
  destination: string;
  travel_dates?: string;
  travel_period?: string;
  adults?: string;
  children?: string;
  message?: string;
  form_name: string;
  page_path?: string;
  created_at?: Timestamp | null;
}

interface SubscriberRow {
  id: string;
  email: string;
  page_path?: string;
  created_at?: Timestamp | null;
}

function formatTs(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== "function") return "Just now";
  return ts.toDate().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState("");

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setAuthReady(true);
      return;
    }
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
  }, []);

  const loadRecords = useCallback(async () => {
    const db = getFirebaseDb();
    if (!db) return;
    setLoadingData(true);
    setDataError("");
    try {
      const enqSnap = await getDocs(
        query(collection(db, "enquiries"), orderBy("created_at", "desc"))
      );
      setEnquiries(
        enqSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<EnquiryRow, "id">),
        }))
      );

      const subSnap = await getDocs(
        query(
          collection(db, "newsletter_subscribers"),
          orderBy("created_at", "desc")
        )
      );
      setSubscribers(
        subSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SubscriberRow, "id">),
        }))
      );
    } catch {
      setDataError(
        "Access denied or Firestore rules rejected this account. Sign in with an authorised admin email."
      );
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (user) loadRecords();
  }, [user, loadRecords]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const auth = getFirebaseAuth();
    if (!auth) {
      setAuthError("Firebase is not configured.");
      return;
    }
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword("");
    } catch {
      setAuthError("Invalid email or password, or Email/Password sign-in is not enabled in Firebase Authentication.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    const db = getFirebaseDb();
    if (!db) return;
    await deleteDoc(doc(db, "enquiries", id));
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  };

  if (!authReady) {
    return (
      <div>
        <p className="k-eyebrow">Admin</p>
        <h1 className="k-display-l mt-3">Enquiries</h1>
        <p className="k-body mt-4">Checking session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md">
        <p className="k-eyebrow">Staff sign in</p>
        <h1 className="k-display-l mt-3">Enquiries</h1>
        <p className="k-body mt-4">
          Sign in with your authorised {SITE_CONFIG.brandShown} admin email to read submitted enquiries.
        </p>

        <form onSubmit={handleSignIn} className="mt-6 space-y-5" noValidate>
          <TextField
            label="Admin email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {authError ? (
            <div className="k-form-banner" role="alert">
              <AlertCircle size={18} aria-hidden="true" className="k-form-banner__icon" />
              <p>{authError}</p>
            </div>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={signingIn}
            loadingLabel="Signing in"
          >
            Sign in
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="k-eyebrow">Admin · {user.email}</p>
          <h1 className="k-display-l mt-2">Enquiries ({enquiries.length})</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            leadingIcon={<RefreshCw size={16} />}
            onClick={loadRecords}
            disabled={loadingData}
          >
            Refresh
          </Button>
          <Button
            type="button"
            variant="quiet"
            size="sm"
            leadingIcon={<LogOut size={16} />}
            onClick={() => {
              const auth = getFirebaseAuth();
              if (auth) signOut(auth);
            }}
          >
            Sign out
          </Button>
        </div>
      </div>

      {dataError ? (
        <div className="k-form-banner mt-6" role="alert">
          <AlertCircle size={18} aria-hidden="true" className="k-form-banner__icon" />
          <p>{dataError}</p>
        </div>
      ) : null}

      <div className="k-credits-table-wrap mt-8">
        <table className="k-credits-table">
          <thead>
            <tr>
              <th>Received</th>
              <th>Name &amp; Contact</th>
              <th>Destination &amp; Dates</th>
              <th>Passengers</th>
              <th>Message</th>
              <th>Source</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={7} className="k-small">
                  {loadingData ? "Loading enquiries..." : "No enquiries submitted yet."}
                </td>
              </tr>
            ) : (
              enquiries.map((item) => (
                <tr key={item.id}>
                  <td>{formatTs(item.created_at)}</td>
                  <td>
                    <div className="font-semibold">{item.name}</div>
                    <div>
                      <a href={`tel:${item.phone}`} className="k-inline-link">
                        {item.phone}
                      </a>
                    </div>
                    <div className="k-caption">{item.email}</div>
                  </td>
                  <td>
                    <div className="font-semibold">{item.destination}</div>
                    {item.travel_dates ? (
                      <div className="k-caption">{item.travel_dates}</div>
                    ) : null}
                    {item.travel_period ? (
                      <div className="k-caption">{item.travel_period}</div>
                    ) : null}
                  </td>
                  <td>
                    {item.adults ? <div>Adults: {item.adults}</div> : null}
                    {item.children ? <div>Children: {item.children}</div> : null}
                  </td>
                  <td className="max-w-xs">{item.message || "—"}</td>
                  <td>
                    <div>{item.form_name}</div>
                    <div className="k-caption">{item.page_path || "/"}</div>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDeleteEnquiry(item.id)}
                      aria-label={`Delete enquiry from ${item.name}`}
                      className="k-btn k-btn--icon"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h2 className="k-h3 mt-10">Updates signups ({subscribers.length})</h2>
      <div className="k-credits-table-wrap mt-4">
        <table className="k-credits-table">
          <thead>
            <tr>
              <th>Received</th>
              <th>Email</th>
              <th>Page</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.length === 0 ? (
              <tr>
                <td colSpan={3} className="k-small">
                  No updates signups yet.
                </td>
              </tr>
            ) : (
              subscribers.map((sub) => (
                <tr key={sub.id}>
                  <td>{formatTs(sub.created_at)}</td>
                  <td>{sub.email}</td>
                  <td>{sub.page_path || "/"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
