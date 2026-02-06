import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Download,
  FileText,
  Loader2,
  MapPin,
  User,
  XCircle,
  GraduationCap,
  Users,
  Calendar,
  Mail,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Application } from '@/types/registration';
import { getApplicationById, updateApplicationStatus, isAuthenticated } from '@/services/api';

const ApplicationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [application, setApplication] = useState<Application | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/admin');
      return;
    }
    fetchApplication();
  }, [id, navigate]);

  const fetchApplication = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const data = await getApplicationById(id);
      setApplication(data);
    } catch (error) {
      toast.error('Failed to fetch application details');
      navigate('/admin/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: 'pending' | 'approved' | 'rejected') => {
    if (!id || !application) return;
    setIsUpdating(true);
    try {
      const updated = await updateApplicationStatus(id, newStatus);
      setApplication({ ...application, status: updated.status });
      toast.success(`Application status updated to ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30 text-base px-4 py-2">
            <Clock className="w-4 h-4 mr-2" />
            Pending Review
          </Badge>
        );
      case 'approved':
        return (
          <Badge variant="outline" className="bg-success/10 text-success border-success/30 text-base px-4 py-2">
            <CheckCircle className="w-4 h-4 mr-2" />
            Approved
          </Badge>
        );
      case 'rejected':
        return (
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30 text-base px-4 py-2">
            <XCircle className="w-4 h-4 mr-2" />
            Rejected
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
          <p className="mt-2 text-muted-foreground">Loading application...</p>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-12 h-12 mx-auto text-destructive" />
          <p className="mt-2 text-foreground font-medium">Application not found</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => navigate('/admin/dashboard')}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="container max-w-6xl mx-auto px-4 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <Button
                variant="outline"
                size="icon"
                onClick={() => navigate('/admin/dashboard')}
                className="rounded-xl"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-foreground font-heading">
                  Application Details
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="font-mono text-xs">
                    {application.applicationId}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {getStatusBadge(application.status)}
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-6 lg:py-8">
        {/* Status Update Card */}
        <div className="bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-foreground">Update Application Status</h3>
              <p className="text-sm text-muted-foreground">
                Change the status of this application
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Select
                value={application.status}
                onValueChange={(value) => handleStatusChange(value as 'pending' | 'approved' | 'rejected')}
                disabled={isUpdating}
              >
                <SelectTrigger className="w-[180px] rounded-xl">
                  {isUpdating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <SelectValue />
                  )}
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-warning" />
                      Pending
                    </span>
                  </SelectItem>
                  <SelectItem value="approved">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      Approved
                    </span>
                  </SelectItem>
                  <SelectItem value="rejected">
                    <span className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-destructive" />
                      Rejected
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  Personal Information
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Full Name</p>
                    <p className="font-semibold text-foreground text-lg">{application.personal.fullName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {application.personal.email}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Phone</p>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {application.personal.phone}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Date of Birth</p>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {application.personal.dateOfBirth}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Gender</p>
                    <Badge variant="secondary" className="capitalize">
                      {application.personal.gender}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Guardian Information */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  Guardian Information
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Guardian Name</p>
                    <p className="font-semibold text-foreground">{application.guardian.guardianName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Guardian Phone</p>
                    <p className="font-medium text-foreground flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {application.guardian.guardianPhone}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Relationship</p>
                    <Badge variant="secondary" className="capitalize">
                      {application.guardian.relationship}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Occupation</p>
                    <p className="font-medium text-foreground">{application.guardian.guardianOccupation}</p>
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Annual Family Income</p>
                    <Badge variant="outline" className="text-sm">
                      ₹ {application.guardian.annualFamilyIncome}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  Address Information
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-muted/30 rounded-xl p-4">
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">Correspondence</Badge>
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {application.address.correspondence.address}
                      <br />
                      {application.address.correspondence.city}, {application.address.correspondence.district}
                      <br />
                      {application.address.correspondence.state} - {application.address.correspondence.pincode}
                    </p>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-4">
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">Permanent</Badge>
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {application.address.permanent.address}
                      <br />
                      {application.address.permanent.city}, {application.address.permanent.district}
                      <br />
                      {application.address.permanent.state} - {application.address.permanent.pincode}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  Academic Information
                </h3>
              </div>
              <div className="p-6 space-y-6">
                {/* Graduation */}
                <div className="bg-muted/30 rounded-xl p-4">
                  <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
                    <Badge className="bg-primary text-primary-foreground">Graduation</Badge>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">University</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.graduation.universityName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">College</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.graduation.collegeName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Stream</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.graduation.stream}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Year</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.graduation.yearOfPassing}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Percentage</p>
                      <Badge variant="outline" className="text-sm font-bold">{application.academic.graduation.percentage}%</Badge>
                    </div>
                  </div>
                </div>

                {/* 12th Class */}
                <div className="bg-muted/30 rounded-xl p-4">
                  <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
                    <Badge variant="secondary">12th Class</Badge>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Board</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class12.board}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">School</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class12.schoolName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Stream</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class12.stream}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Year</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class12.yearOfPassing}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Percentage</p>
                      <Badge variant="outline" className="text-sm font-bold">{application.academic.class12.percentage}%</Badge>
                    </div>
                  </div>
                </div>

                {/* 10th Class */}
                <div className="bg-muted/30 rounded-xl p-4">
                  <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
                    <Badge variant="secondary">10th Class</Badge>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Board</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class10.board}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">School</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class10.schoolName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Stream</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class10.stream}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Year</p>
                      <p className="font-medium text-foreground text-sm">{application.academic.class10.yearOfPassing}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Percentage</p>
                      <Badge variant="outline" className="text-sm font-bold">{application.academic.class10.percentage}%</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Timeline */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  Timeline
                </h3>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Applied On</p>
                    <p className="font-medium text-foreground">{formatDate(application.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Last Updated</p>
                    <p className="font-medium text-foreground">{formatDate(application.updatedAt)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  Documents
                </h3>
              </div>
              <div className="p-4 space-y-3">
                {Object.entries(application.documentUrls).map(([key, url]) => (
                  <div key={key} className="flex items-center justify-between bg-muted/30 rounded-xl p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground capitalize font-medium">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(url, '_blank')}
                      className="rounded-lg"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-primary/5 to-transparent px-6 py-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Quick Actions</h3>
              </div>
              <div className="p-4 space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl h-11"
                  onClick={() => {
                    window.location.href = `mailto:${application.personal.email}`;
                  }}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start rounded-xl h-11"
                  onClick={() => {
                    window.location.href = `tel:${application.personal.phone}`;
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Applicant
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApplicationDetail;
