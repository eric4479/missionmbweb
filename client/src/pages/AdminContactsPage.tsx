import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Users, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  Building, 
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw
} from 'lucide-react';
import type { ContactRequest } from '@shared/schema';

export default function AdminContactsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const { data: contacts, isLoading, error, refetch } = useQuery({
    queryKey: ['/api/contact', refreshKey],
    queryFn: async () => {
      const response = await fetch('/api/contact');
      if (!response.ok) {
        throw new Error('Failed to fetch contacts');
      }
      const data = await response.json();
      return data.data as ContactRequest[];
    },
  });

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    refetch();
  };

  const formatDate = (dateString: string | Date | null) => {
    if (!dateString) return 'No date';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getBuildingTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Commercial Building': 'bg-blue-100 text-blue-800',
      'Garage': 'bg-green-100 text-green-800',
      'Agricultural Barn': 'bg-yellow-100 text-yellow-800',
      'Carport': 'bg-purple-100 text-purple-800',
      'Custom': 'bg-gray-100 text-gray-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-neutral-600">Loading contacts...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-neutral-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <XCircle className="h-8 w-8 mx-auto mb-4 text-red-500" />
              <p className="text-red-600">Failed to load contacts</p>
              <Button onClick={handleRefresh} className="mt-4">
                Try Again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin - Contact Requests | Mission Metal Buildings</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-neutral-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
                  <Users className="h-8 w-8" />
                  Contact Requests Dashboard
                </h1>
                <p className="text-neutral-600 mt-2">
                  Manage and track customer inquiries from the website contact form
                </p>
              </div>
              <Button onClick={handleRefresh} variant="outline" className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">Total Contacts</p>
                    <p className="text-2xl font-bold text-primary">{contacts?.length || 0}</p>
                  </div>
                  <Users className="h-8 w-8 text-primary opacity-60" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">Today</p>
                    <p className="text-2xl font-bold text-green-600">
                      {contacts?.filter(contact => {
                        if (!contact.createdAt) return false;
                        return new Date(contact.createdAt).toDateString() === new Date().toDateString();
                      }).length || 0}
                    </p>
                  </div>
                  <Calendar className="h-8 w-8 text-green-600 opacity-60" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">This Week</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {contacts?.filter(contact => {
                        if (!contact.createdAt) return false;
                        const contactDate = new Date(contact.createdAt);
                        const weekAgo = new Date();
                        weekAgo.setDate(weekAgo.getDate() - 7);
                        return contactDate >= weekAgo;
                      }).length || 0}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600 opacity-60" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">Building Types</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {new Set(contacts?.map(c => c.buildingType)).size || 0}
                    </p>
                  </div>
                  <Building className="h-8 w-8 text-purple-600 opacity-60" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contacts List */}
          <div className="space-y-6">
            {contacts && contacts.length > 0 ? (
              contacts
                .sort((a, b) => {
                  const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                  const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                  return dateB - dateA;
                })
                .map((contact) => (
                  <Card key={contact.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{contact.fullName}</CardTitle>
                            <p className="text-sm text-neutral-600 flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {formatDate(contact.createdAt)}
                            </p>
                          </div>
                        </div>
                        <Badge className={getBuildingTypeColor(contact.buildingType)}>
                          {contact.buildingType}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-neutral-500" />
                          <span className="text-sm">{contact.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-neutral-500" />
                          <span className="text-sm">{contact.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-neutral-500" />
                          <span className="text-sm">{contact.location}</span>
                        </div>
                      </div>

                      {(contact.estimatedInstallDate || contact.etaTimeframe) && (
                        <>
                          <Separator className="my-4" />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            {contact.estimatedInstallDate && (
                              <div>
                                <p className="text-sm font-medium text-neutral-700 mb-1">
                                  Estimated Install Date
                                </p>
                                <p className="text-sm text-neutral-600">{contact.estimatedInstallDate}</p>
                              </div>
                            )}
                            {contact.etaTimeframe && (
                              <div>
                                <p className="text-sm font-medium text-neutral-700 mb-1">
                                  Time Frame
                                </p>
                                <p className="text-sm text-neutral-600">{contact.etaTimeframe}</p>
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {contact.message && (
                        <>
                          <Separator className="my-4" />
                          <div>
                            <p className="text-sm font-medium text-neutral-700 mb-2">
                              Project Details
                            </p>
                            <p className="text-sm text-neutral-600 bg-neutral-50 p-3 rounded-lg">
                              {contact.message}
                            </p>
                          </div>
                        </>
                      )}

                      <Separator className="my-4" />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm text-green-600">Stored Locally</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-blue-500" />
                            <span className="text-sm text-blue-600">Sent to HubSpot</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-purple-500" />
                            <span className="text-sm text-purple-600">Email Notification</span>
                          </div>
                        </div>
                        <p className="text-xs text-neutral-500">ID: {contact.id}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Users className="h-12 w-12 mx-auto mb-4 text-neutral-400" />
                  <h3 className="text-lg font-medium text-neutral-700 mb-2">
                    No Contact Requests Yet
                  </h3>
                  <p className="text-neutral-600">
                    Contact requests submitted through the website will appear here.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </>
  );
}