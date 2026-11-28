import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import {
  CheckCircleRounded,
  ErrorOutlineRounded,
  GroupsRounded,
  HomeRounded,
  HourglassTopRounded,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { jivandanAPI } from '../services/api';
import { usePortal } from '../portal/PortalContext';

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const JivandanPaymentResult = () => {
  const location = useLocation();
  const { path } = usePortal();
  const query = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const referenceId = query.get('referenceId') || sessionStorage.getItem('jivandanLastReferenceId');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let timer;
    let cancelled = false;
    let attempts = 0;

    const checkStatus = async () => {
      if (!referenceId) {
        setError('Payment reference उपलब्ध नहीं है।');
        setLoading(false);
        return;
      }

      try {
        const response = await jivandanAPI.getPaymentStatus(referenceId);
        if (cancelled) return;
        setStatus(response.data);
        setError('');
        setLoading(false);

        const finalState = response.data?.paid || ['FAILED', 'EXPIRED', 'CANCELLED'].includes(response.data?.paymentStatus);
        if (!finalState && attempts < 20) {
          attempts += 1;
          timer = window.setTimeout(checkStatus, 2500);
        }
      } catch (err) {
        if (cancelled) return;
        setError(err?.response?.data?.message || 'Payment status verify नहीं हो पाया।');
        setLoading(false);
      }
    };

    checkStatus();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [referenceId]);

  const paid = status?.paid === true;
  const failed = ['FAILED', 'EXPIRED', 'CANCELLED'].includes(status?.paymentStatus);

  return (
    <Layout>
      <Box sx={{ py: { xs: 6, md: 9 }, background: 'linear-gradient(180deg,#f7f5ff 0%,#fff 100%)', minHeight: '65vh' }}>
        <Container maxWidth="sm">
          <Paper sx={{ p: { xs: 3, sm: 4.5 }, borderRadius: 4, textAlign: 'center', boxShadow: '0 18px 48px rgba(33,25,63,.12)' }}>
            {loading ? (
              <>
                <CircularProgress size={52} />
                <Typography variant="h5" sx={{ mt: 2, fontWeight: 900, color: '#21193f' }}>
                  भुगतान सत्यापित किया जा रहा है
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: '#64748b' }}>
                  Razorpay से confirmation प्राप्त होते ही सदस्यता status update हो जाएगा।
                </Typography>
              </>
            ) : error ? (
              <>
                <ErrorOutlineRounded sx={{ fontSize: 64, color: '#b42318' }} />
                <Typography variant="h5" sx={{ mt: 1, fontWeight: 900, color: '#21193f' }}>
                  Payment status उपलब्ध नहीं है
                </Typography>
                <Alert severity="error" sx={{ mt: 2, textAlign: 'left' }}>{error}</Alert>
              </>
            ) : paid ? (
              <>
                <CheckCircleRounded sx={{ fontSize: 76, color: '#15803d' }} />
                <Typography variant="h4" sx={{ mt: 1, fontWeight: 900, color: '#166534' }}>
                  जीवन दान सफल
                </Typography>
                <Typography variant="body1" sx={{ mt: 1, color: '#475569' }}>
                  आपका भुगतान सफलतापूर्वक प्राप्त हो गया है और वार्षिक सदस्यता सक्रिय कर दी गई है।
                </Typography>
                <Box sx={{ mt: 3, p: 2.2, borderRadius: 3, bgcolor: '#f0fdf4', textAlign: 'left' }}>
                  <Typography variant="body2"><strong>Reference:</strong> {status.referenceId}</Typography>
                  <Typography variant="body2" sx={{ mt: 0.7 }}><strong>Membership:</strong> {status.membershipState || 'ACTIVE'}</Typography>
                  <Typography variant="body2" sx={{ mt: 0.7 }}><strong>Validity:</strong> {formatDate(status.membershipStartDate)} – {formatDate(status.membershipEndDate)}</Typography>
                  {status.continuityNumber && (
                    <Typography variant="body2" sx={{ mt: 0.7 }}><strong>Continuity:</strong> वर्ष {status.continuityNumber}</Typography>
                  )}
                </Box>
              </>
            ) : failed ? (
              <>
                <ErrorOutlineRounded sx={{ fontSize: 68, color: '#b42318' }} />
                <Typography variant="h5" sx={{ mt: 1, fontWeight: 900, color: '#21193f' }}>
                  भुगतान पूर्ण नहीं हुआ
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: '#64748b' }}>
                  Status: {status?.paymentStatus || 'FAILED'}
                </Typography>
              </>
            ) : (
              <>
                <HourglassTopRounded sx={{ fontSize: 68, color: '#a16207' }} />
                <Typography variant="h5" sx={{ mt: 1, fontWeight: 900, color: '#21193f' }}>
                  Payment confirmation की प्रतीक्षा है
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, color: '#64748b' }}>
                  Razorpay webhook प्राप्त होते ही यह page automatically update हो जाएगा।
                </Typography>
              </>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="center" spacing={1.5} sx={{ mt: 3.5 }}>
              <Button component={Link} to={path('/')} variant="outlined" startIcon={<HomeRounded />} sx={{ fontWeight: 800 }}>
                Home
              </Button>
              <Button component={Link} to={path('/jivandan-members')} variant="contained" startIcon={<GroupsRounded />} sx={{ fontWeight: 900, bgcolor: '#6f5cc2' }}>
                जीवन दान सूची देखें
              </Button>
            </Stack>
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
};

export default JivandanPaymentResult;
