import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {
  ArrowBackRounded,
  CheckCircleRounded,
  CloseRounded,
  FavoriteRounded,
  LockRounded,
  OpenInNewRounded,
  PersonSearchRounded,
  VerifiedRounded,
} from '@mui/icons-material';
import { jivandanAPI } from '../services/api';

const COLORS = {
  blue: '#1246b8',
  red: '#ef3b14',
  yellow: '#f5d52a',
  navy: '#21193f',
  purple: '#6f5cc2',
  green: '#15803d',
  border: '#e5e7eb',
  muted: '#64748b',
};

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const statusLabel = (state) => {
  switch (state) {
    case 'ACTIVE':
      return 'सदस्यता सक्रिय';
    case 'GRACE':
      return 'नवीनीकरण अवधि';
    case 'SCHEDULED':
      return 'सदस्यता निर्धारित';
    case 'LAPSED':
      return 'सदस्यता समाप्त';
    default:
      return 'जीवन दान शेष';
  }
};

const DetailItem = ({ label, value }) => (
  <Box>
    <Typography variant="caption" sx={{ color: COLORS.muted, fontWeight: 700 }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ color: COLORS.navy, fontWeight: 800, mt: 0.25 }}>
      {value || '—'}
    </Typography>
  </Box>
);

const JivandanDialog = ({ open, onClose }) => {
  const [lookupMode, setLookupMode] = useState('memberId');
  const [form, setForm] = useState({ memberId: '', mobileNumber: '' });
  const [member, setMember] = useState(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setLookupMode('memberId');
      setForm({ memberId: '', mobileNumber: '' });
      setMember(null);
      setLookupLoading(false);
      setPaymentLoading(false);
      setError('');
    }
  }, [open]);

  const amount = useMemo(() => {
    const paise = member?.amountPaise ?? 25500;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: member?.currency || 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  }, [member]);

  const getErrorMessage = (err, fallback) =>
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    fallback;

  const handleLookup = async (event) => {
    event?.preventDefault();
    const memberId = lookupMode === 'memberId' ? form.memberId.trim() : '';
    const mobileNumber = lookupMode === 'mobile'
      ? form.mobileNumber.replace(/\D/g, '')
      : '';

    if (lookupMode === 'memberId' && !memberId) {
      setError('कृपया सदस्य क्रमांक दर्ज करें।');
      return;
    }

    if (lookupMode === 'mobile' && mobileNumber.length < 10) {
      setError('कृपया सही पंजीकृत मोबाइल नंबर दर्ज करें।');
      return;
    }

    try {
      setLookupLoading(true);
      setError('');
      const response = await jivandanAPI.lookupMember(memberId, mobileNumber);
      setMember(response.data);
    } catch (err) {
      setMember(null);
      setError(
        getErrorMessage(
          err,
          'दिए गए सदस्य क्रमांक या मोबाइल नंबर से कोई सदस्य नहीं मिला।',
        ),
      );
    } finally {
      setLookupLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      setPaymentLoading(true);
      setError('');

      // After lookup we already have the canonical member ID from the backend.
      // Use it to start payment so no login/mobile re-entry is required.
      const response = await jivandanAPI.startPayment(member.memberId, '');

      const { referenceId, paymentUrl } = response.data || {};

      if (!paymentUrl) {
        throw new Error('Razorpay payment URL was not returned by the server.');
      }

      if (referenceId) {
        sessionStorage.setItem('jivandanLastReferenceId', referenceId);
      }

      window.location.assign(paymentUrl);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          'Razorpay payment शुरू नहीं हो पाया। कृपया पुनः प्रयास करें।',
        ),
      );
      setPaymentLoading(false);
    }
  };

  const resetLookup = () => {
    setMember(null);
    setError('');
  };

  return (
    <Dialog
      open={open}
      onClose={paymentLoading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: 'hidden',
          boxShadow: '0 28px 80px rgba(33,25,63,0.28)',
        },
      }}
    >
      <DialogTitle sx={{ p: 0 }}>
        <Box sx={{ bgcolor: COLORS.blue, color: '#fff', px: 3, py: 2.1 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <FavoriteRounded />
              <Box>
                <Typography sx={{ fontWeight: 900, fontSize: '1.14rem', lineHeight: 1.2 }}>
                  वार्षिक सदस्यता
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.92, fontWeight: 700 }}>
                  जीवन दान • दुर्घटना सहयोग
                </Typography>
              </Box>
            </Stack>
            <IconButton onClick={onClose} disabled={paymentLoading} sx={{ color: '#fff' }}>
              <CloseRounded />
            </IconButton>
          </Stack>
        </Box>
        <Box sx={{ height: 8, bgcolor: COLORS.red }} />
        <Box sx={{ height: 6, bgcolor: COLORS.yellow }} />
      </DialogTitle>

      <DialogContent sx={{ px: { xs: 2, sm: 3 }, py: 3 }}>
        {!member ? (
          <Box component="form" onSubmit={handleLookup}>
            <Box sx={{ textAlign: 'center', mb: 2.5 }}>
              <PersonSearchRounded sx={{ fontSize: 44, color: COLORS.purple }} />
              <Typography variant="h6" sx={{ color: COLORS.navy, fontWeight: 900, mt: 0.5 }}>
                सदस्य की जानकारी सत्यापित करें
              </Typography>
              <Typography variant="body2" sx={{ color: COLORS.muted, mt: 0.6 }}>
                सदस्य क्रमांक या पंजीकृत मोबाइल नंबर में से किसी एक से आगे बढ़ें। लॉगिन आवश्यक नहीं है।
              </Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Stack spacing={2}>
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={lookupMode}
                onChange={(_, value) => {
                  if (!value || lookupLoading) return;
                  setLookupMode(value);
                  setForm({ memberId: '', mobileNumber: '' });
                  setError('');
                }}
                sx={{
                  '& .MuiToggleButton-root': {
                    py: 1.1,
                    borderColor: '#ddd6fe',
                    color: COLORS.navy,
                    fontWeight: 900,
                    textTransform: 'none',
                  },
                  '& .Mui-selected': {
                    bgcolor: '#ede9fe !important',
                    color: `${COLORS.purple} !important`,
                    borderColor: `${COLORS.purple} !important`,
                  },
                }}
              >
                <ToggleButton value="memberId">Member ID से खोजें</ToggleButton>
                <ToggleButton value="mobile">Mobile Number से खोजें</ToggleButton>
              </ToggleButtonGroup>

              {lookupMode === 'memberId' ? (
                <TextField
                  label="सदस्य क्रमांक / Member ID"
                  fullWidth
                  autoFocus
                  value={form.memberId}
                  onChange={(e) =>
                    setForm({ memberId: e.target.value, mobileNumber: '' })
                  }
                  disabled={lookupLoading}
                  helperText="अपना सदस्य क्रमांक दर्ज करें।"
                />
              ) : (
                <TextField
                  label="पंजीकृत मोबाइल नंबर"
                  fullWidth
                  autoFocus
                  inputMode="numeric"
                  value={form.mobileNumber}
                  onChange={(e) =>
                    setForm({
                      memberId: '',
                      mobileNumber: e.target.value.replace(/\D/g, '').slice(0, 13),
                    })
                  }
                  disabled={lookupLoading}
                  helperText="अपने खाते में पंजीकृत मोबाइल नंबर दर्ज करें।"
                />
              )}
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={lookupLoading}
                startIcon={lookupLoading ? <CircularProgress size={18} color="inherit" /> : <VerifiedRounded />}
                sx={{
                  py: 1.25,
                  borderRadius: 2.5,
                  fontWeight: 900,
                  bgcolor: COLORS.purple,
                  '&:hover': { bgcolor: '#5946ac' },
                }}
              >
                {lookupLoading ? 'सत्यापन हो रहा है...' : 'सदस्य सत्यापित करें'}
              </Button>
            </Stack>
          </Box>
        ) : (
          <Stack spacing={2.2}>
            {error && <Alert severity="error">{error}</Alert>}

            <Paper
              variant="outlined"
              sx={{
                p: 2.2,
                borderRadius: 3,
                borderColor: member.jivandanDone ? '#bbf7d0' : '#ddd6fe',
                bgcolor: member.jivandanDone ? '#f0fdf4' : '#faf8ff',
              }}
            >
              <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1.5}>
                <Box>
                  <Typography variant="caption" sx={{ color: COLORS.muted, fontWeight: 800 }}>
                    सत्यापित सदस्य
                  </Typography>
                  <Typography variant="h6" sx={{ color: COLORS.navy, fontWeight: 900 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.muted, fontWeight: 700 }}>
                    {member.memberId} • {member.maskedMobileNumber}
                  </Typography>
                </Box>
                <Chip
                  icon={member.jivandanDone ? <CheckCircleRounded /> : undefined}
                  label={statusLabel(member.membershipState)}
                  sx={{
                    alignSelf: { xs: 'flex-start', sm: 'center' },
                    fontWeight: 900,
                    bgcolor: member.jivandanDone ? '#dcfce7' : '#fee2e2',
                    color: member.jivandanDone ? '#166534' : '#991b1b',
                  }}
                />
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}><DetailItem label="विभाग" value={member.department} /></Grid>
                <Grid item xs={6}><DetailItem label="जिला" value={member.district} /></Grid>
                <Grid item xs={6}><DetailItem label="संभाग" value={member.sambhag} /></Grid>
                <Grid item xs={6}><DetailItem label="ब्लॉक" value={member.block} /></Grid>
              </Grid>
            </Paper>

            {member.jivandanDone ? (
              <Alert
                severity="success"
                icon={<CheckCircleRounded fontSize="inherit" />}
                sx={{ borderRadius: 3 }}
              >
                <Typography sx={{ fontWeight: 900 }}>जीवन दान पूर्ण है।</Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  सदस्यता अवधि: {formatDate(member.membershipStartDate)} से {formatDate(member.membershipEndDate)}
                  {member.continuityNumber ? ` • निरंतर सदस्यता वर्ष: ${member.continuityNumber}` : ''}
                </Typography>
              </Alert>
            ) : (
              <Paper
                sx={{
                  p: 2.4,
                  borderRadius: 3,
                  color: '#fff',
                  background: `linear-gradient(135deg, ${COLORS.navy} 0%, ${COLORS.purple} 100%)`,
                }}
              >
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.85, fontWeight: 700 }}>
                      वार्षिक सदस्यता सहयोग राशि
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 900, mt: 0.3 }}>
                      {amount}
                    </Typography>
                  </Box>
                  <LockRounded sx={{ fontSize: 38, opacity: 0.8 }} />
                </Stack>
                <Typography variant="caption" sx={{ display: 'block', mt: 1.5, opacity: 0.85 }}>
                  भुगतान Razorpay की सुरक्षित hosted payment page पर किया जाएगा।
                </Typography>
              </Paper>
            )}
          </Stack>
        )}
      </DialogContent>

      {member && (
        <DialogActions sx={{ px: 3, pb: 3, pt: 0, justifyContent: 'space-between' }}>
          <Button
            onClick={resetLookup}
            disabled={paymentLoading}
            startIcon={<ArrowBackRounded />}
            sx={{ fontWeight: 800, color: COLORS.muted }}
          >
            बदलें
          </Button>

          {member.jivandanDone ? (
            <Button onClick={onClose} variant="contained" sx={{ fontWeight: 900, bgcolor: COLORS.green }}>
              बंद करें
            </Button>
          ) : (
            <Button
              onClick={handlePayment}
              disabled={paymentLoading}
              variant="contained"
              size="large"
              endIcon={!paymentLoading ? <OpenInNewRounded /> : undefined}
              startIcon={paymentLoading ? <CircularProgress size={18} color="inherit" /> : undefined}
              sx={{
                px: 3,
                py: 1.1,
                borderRadius: 2.5,
                fontWeight: 900,
                bgcolor: COLORS.red,
                '&:hover': { bgcolor: '#d92d0b' },
              }}
            >
              {paymentLoading ? 'Razorpay खोला जा रहा है...' : `${amount} का भुगतान करें`}
            </Button>
          )}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default JivandanDialog;
