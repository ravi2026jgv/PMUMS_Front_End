import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  Grid,
  InputAdornment,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import {
  CheckCircleRounded,
  FavoriteRounded,
  GroupsRounded,
  PaymentsRounded,
  PersonSearchRounded,
  RefreshRounded,
  SearchRounded,
  VolunteerActivismRounded,
} from '@mui/icons-material';
import Layout from '../components/Layout/Layout';
import JivandanDialog from '../components/JivandanDialog';
import { jivandanAPI, publicApi } from '../services/api';

const COLORS = {
  navy: '#21193f',
  purple: '#6f5cc2',
  blue: '#1246b8',
  green: '#15803d',
  greenBg: '#f0fdf4',
  red: '#b42318',
  redBg: '#fff1f2',
  amber: '#a16207',
  amberBg: '#fef9c3',
  muted: '#64748b',
  border: '#e2dcf3',
};

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value.includes?.('T') ? value : `${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

const fullName = (row) => [row?.name, row?.surname].filter(Boolean).join(' ') || '—';

const membershipLabel = (state) => {
  switch (state) {
    case 'ACTIVE': return 'ACTIVE';
    case 'GRACE': return 'GRACE PERIOD';
    case 'SCHEDULED': return 'SCHEDULED';
    case 'LAPSED': return 'LAPSED';
    default: return 'NOT DONE';
  }
};

const statusChipSx = (state, done) => {
  if (state === 'GRACE') return { bgcolor: COLORS.amberBg, color: COLORS.amber };
  if (done) return { bgcolor: '#dcfce7', color: '#166534' };
  return { bgcolor: '#fee2e2', color: '#991b1b' };
};

const StatCard = ({ icon, title, value, caption, accent = COLORS.purple, tint = "#f4f2fb" }) => (
  <Card
    variant="outlined"
    sx={{
      height: '100%',
      borderRadius: "24px",
      borderColor: COLORS.border,
      borderTop: `4px solid ${accent}`,
      bgcolor: "#fff",
      boxShadow: '0 8px 24px rgba(33,25,63,0.06)',
    }}
  >
    <CardContent sx={{ p: 2.2 }}>
      <Stack direction="row" spacing={1.4} alignItems="center">
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2.2,
            display: 'grid',
            placeItems: 'center',
            bgcolor: tint,
            color: accent,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="caption" sx={{ color: COLORS.muted, fontWeight: 800 }}>
            {title}
          </Typography>
          <Typography variant="h4" sx={{ color: accent, fontSize: { xs: "1.65rem", md: "2rem" }, fontWeight: 900, lineHeight: 1.25, fontVariantNumeric: "tabular-nums" }}>
            {value}
          </Typography>
          {caption && (
            <Typography variant="caption" sx={{ color: COLORS.muted }}>
              {caption}
            </Typography>
          )}
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

const JivandanMembers = () => {
  const [rows, setRows] = useState([]);
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [sambhagOptions, setSambhagOptions] = useState([]);
  const [districtOptions, setDistrictOptions] = useState([]);
  const [blockOptions, setBlockOptions] = useState([]);

  const [filters, setFilters] = useState({
    sambhagId: '',
    districtId: '',
    blockId: '',
    userId: '',
    name: '',
    mobile: '',
  });

  const pageSize = 50;

  const loadLocations = useCallback(async () => {
    try {
      const response = await publicApi.get('/locations/hierarchy');
      const sambhags = response.data?.states?.[0]?.sambhags || [];
      setSambhagOptions(sambhags);
    } catch (err) {
      console.error('Unable to load location hierarchy', err);
    }
  }, []);

  const loadSummary = useCallback(async () => {
    try {
      setSummaryError(false);
      const response = await jivandanAPI.getSummary();
      setSummary(response.data);
    } catch (err) {
      setSummaryError(true);
      console.error('Unable to load Jivandan summary', err);
    }
  }, []);

  const loadMembers = useCallback(async (targetPage = page, activeFilters = filters) => {
    try {
      setLoading(true);
      setError('');

      const params = {
        page: targetPage,
        size: pageSize,
      };

      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value) params[key] = value;
      });

      const response = await jivandanAPI.getMembers(params);
      const data = response.data || {};
      setRows(Array.isArray(data.content) ? data.content : []);
      setPage(Number.isInteger(data.page) ? data.page : targetPage);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      setError(err?.response?.data?.message || 'एनुअल मेंबर सूची लोड नहीं हो पाई। कृपया पुनः प्रयास करें।');
      setRows([]);
      setTotalElements(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    loadLocations();
    loadSummary();
    loadMembers(0, filters);
    // Initial load only; filters are applied explicitly via Search button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSambhagChange = (value) => {
    const selected = sambhagOptions.find((item) => String(item.id) === String(value));
    setDistrictOptions(selected?.districts || []);
    setBlockOptions([]);
    setFilters((prev) => ({ ...prev, sambhagId: value, districtId: '', blockId: '' }));
  };

  const handleDistrictChange = (value) => {
    const selected = districtOptions.find((item) => String(item.id) === String(value));
    setBlockOptions(selected?.blocks || []);
    setFilters((prev) => ({ ...prev, districtId: value, blockId: '' }));
  };

  const applyFilters = () => {
    setPage(0);
    setAppliedFilters({ ...filters });
    loadMembers(0, filters);
  };

  const clearFilters = () => {
    const empty = { sambhagId: '', districtId: '', blockId: '', userId: '', name: '', mobile: '' };
    setFilters(empty);
    setAppliedFilters({});
    setDistrictOptions([]);
    setBlockOptions([]);
    setPage(0);
    loadMembers(0, empty);
  };

  const amountText = useMemo(() => {
    const paise = summary?.annualMembershipAmountPaise ?? 25500;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: summary?.currency || 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  }, [summary]);

  return (
    <Layout>
      <Box
        sx={{
          py: { xs: 4, md: 5 },
          background: 'linear-gradient(180deg, #f7f5ff 0%, #ffffff 45%)',
          minHeight: '70vh',
          '& .MuiTypography-root, & .MuiButton-root, & .MuiChip-root, & .MuiTableCell-root, & .MuiInputBase-root': { fontFamily: 'Noto Sans Devanagari, Poppins, Arial, sans-serif' },
        }}
      >
        <Container maxWidth="xl">
          <Card elevation={0} sx={{ mb: 4, borderRadius: { xs: '28px', md: '38px' }, background: 'linear-gradient(135deg, #221b43 0%, #30295c 48%, #3b3268 100%)', color: '#fff', borderTop: '7px solid #6f5cc2', boxShadow: '0 30px 90px rgba(34,27,67,0.22)' }}>
            <CardContent sx={{ p: { xs: 3, md: 5 }, textAlign: 'center' }}>
              <Box sx={{ width: 70, height: 70, mx: 'auto', mb: 2, borderRadius: '22px', display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.25)' }}>
                <VolunteerActivismRounded sx={{ fontSize: 38, color: '#fff' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: '2rem', md: '3rem' } }}>वार्षिक सदस्य सूची</Typography>
              <Typography sx={{ mt: 1, color: 'rgba(255,255,255,.9)', fontWeight: 600 }}>वार्षिक सदस्यता • जीवन दान • दुर्घटना सहयोग</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems="center" justifyContent="center" sx={{ mt: 2.5 }}>
                <Chip label={loading ? 'सूची लोड हो रही है...' : error ? 'रिकॉर्ड उपलब्ध नहीं' : `कुल ${totalElements.toLocaleString('hi-IN')} रिकॉर्ड`} sx={{ color: '#fff', fontWeight: 700, bgcolor: 'rgba(255,255,255,.16)', border: '1px solid rgba(255,255,255,.24)' }} />
                <Button variant="contained" size="large" startIcon={<FavoriteRounded />} onClick={() => setDialogOpen(true)} sx={{ bgcolor: '#ef3b14', color: '#fff', fontWeight: 900, borderRadius: '14px', px: 2.8, '&:hover': { bgcolor: '#d92d0b' } }}>जीवनदान हेतु पंजीयन करें</Button>
              </Stack>
            </CardContent>
          </Card>

          {summaryError && <Alert severity="warning" sx={{ mb: 2 }} action={<Button color="inherit" onClick={loadSummary}>पुनः प्रयास करें</Button>}>सदस्यता के आँकड़े उपलब्ध नहीं हैं।</Alert>}
          <Typography sx={{ color: COLORS.navy, fontWeight: 800, mb: 1.5 }}>समग्र सदस्यता आँकड़े</Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={<GroupsRounded />} title="कुल सदस्य" value={summary ? (summary.totalMembers ?? 0).toLocaleString('hi-IN') : '—'} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={<CheckCircleRounded />} title="जीवन दान पूर्ण" accent={COLORS.green} tint={COLORS.greenBg} value={summary ? (summary.jivandanCompleted ?? 0).toLocaleString('hi-IN') : '—'} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={<PersonSearchRounded />} title="जीवन दान शेष" accent={COLORS.amber} tint={COLORS.amberBg} value={summary ? (summary.jivandanPending ?? 0).toLocaleString('hi-IN') : '—'} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                icon={<PaymentsRounded />}
                title="वार्षिक सहयोग"
                value={summary ? amountText : "—"}
                caption={summary ? `${summary.completionPercentage ?? 0}% पूर्णता` : ""}
              />
            </Grid>
          </Grid>

          <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: '28px', borderColor: COLORS.border, borderTop: '7px solid #6f5cc2', bgcolor: '#fff', boxShadow: '0 24px 70px rgba(34,27,67,.10)', mb: 3, '& .MuiOutlinedInput-root': { borderRadius: '14px', bgcolor: '#fff' } }}>
            <Typography sx={{ color: COLORS.navy, fontWeight: 900, fontSize: '1.35rem', mb: .5 }}>खोज और फिल्टर</Typography>
            <Typography sx={{ color: COLORS.muted, fontWeight: 600, mb: 2.5 }}>संभाग, जिला, ब्लॉक, सदस्य क्रमांक, नाम या मोबाइल नंबर से सदस्य खोजें।</Typography>
            <Grid container spacing={1.5} alignItems="center">
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <Select
                    displayEmpty
                    value={filters.sambhagId}
                    onChange={(e) => handleSambhagChange(e.target.value)}
                  >
                    <MenuItem value="">सभी संभाग</MenuItem>
                    {sambhagOptions.map((item) => (
                      <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <Select
                    displayEmpty
                    disabled={!filters.sambhagId}
                    value={filters.districtId}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                  >
                    <MenuItem value="">सभी जिले</MenuItem>
                    {districtOptions.map((item) => (
                      <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <Select
                    displayEmpty
                    disabled={!filters.districtId}
                    value={filters.blockId}
                    onChange={(e) => setFilters((prev) => ({ ...prev, blockId: e.target.value }))}
                  >
                    <MenuItem value="">सभी ब्लॉक</MenuItem>
                    {blockOptions.map((item) => (
                      <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="सदस्य क्रमांक"
                  value={filters.userId}
                  onChange={(e) => setFilters((prev) => ({ ...prev, userId: e.target.value }))}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="नाम"
                  value={filters.name}
                  onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
                  InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded fontSize="small" /></InputAdornment> }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="मोबाइल नंबर से खोजें"
                  value={filters.mobile}
                  onChange={(e) => setFilters((prev) => ({ ...prev, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) }))}
                />
              </Grid>
              <Grid item xs={12}>
                <Stack direction="row" spacing={1} justifyContent="flex-end">
                  <Button startIcon={<RefreshRounded />} onClick={clearFilters} variant="outlined" sx={{ fontWeight: 800, color: COLORS.purple, borderColor: COLORS.purple, borderRadius: "14px" }}>
                    साफ करें
                  </Button>
                  <Button variant="contained" startIcon={<SearchRounded />} onClick={applyFilters} sx={{ bgcolor: COLORS.purple, fontWeight: 900, borderRadius: "14px", "&:hover": { bgcolor: "#5946ac" } }}>
                    खोजें
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Paper>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Paper variant="outlined" sx={{ borderRadius: "24px", bgcolor: "#fff", borderColor: COLORS.border, overflow: 'hidden' }}>
            <Box sx={{ px: 2.2, py: 1.5, bgcolor: '#faf9ff', borderBottom: `1px solid ${COLORS.border}` }}>
              <Typography variant="body2" sx={{ color: COLORS.muted, fontWeight: 800 }}>
                {loading ? "सूची लोड हो रही है..." : error ? "रिकॉर्ड उपलब्ध नहीं" : `कुल रिकॉर्ड: ${totalElements.toLocaleString("hi-IN")}`}
              </Typography>
            </Box>

            <TableContainer sx={{ maxHeight: 650 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    {['Member ID', 'नाम', 'विभाग', 'संभाग', 'जिला', 'ब्लॉक', 'जीवन दान', 'भुगतान तिथि', 'सदस्यता अवधि', 'निरंतर वर्ष'].map((label) => (
                      <TableCell key={label} sx={{ bgcolor: COLORS.navy, color: '#fff', fontWeight: 900, whiteSpace: 'nowrap' }}>
                        {label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={10} align="center" sx={{ py: 8 }}>
                        <CircularProgress />
                        <Typography variant="body2" sx={{ mt: 1, color: COLORS.muted }}>सूची लोड हो रही है...</Typography>
                      </TableCell>
                    </TableRow>
                  ) : rows.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={10} align="center" sx={{ py: 8, color: COLORS.muted }}>
                        कोई रिकॉर्ड नहीं मिला।
                      </TableCell>
                    </TableRow>
                  ) : (
                    rows.map((row) => (
                      <TableRow
                        key={row.id}
                        hover
                        sx={{
                          bgcolor: row.jivandanDone ? '#f5fcf7' : '#fff',
                          '&:hover': { bgcolor: '#f4f2fb' },
                        }}
                      >
                        <TableCell sx={{ fontWeight: 900, color: COLORS.navy }}>{row.registrationNumber || row.id}</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>{fullName(row)}</TableCell>
                        <TableCell>{row.department || '—'}</TableCell>
                        <TableCell>{row.sambhag || '—'}</TableCell>
                        <TableCell>{row.district || '—'}</TableCell>
                        <TableCell>{row.block || '—'}</TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={row.jivandanDone ? 'पूर्ण' : 'शेष'}
                            icon={row.jivandanDone ? <CheckCircleRounded /> : undefined}
                            sx={{ fontWeight: 900, ...statusChipSx(row.membershipState, row.jivandanDone) }}
                          />
                          <Typography variant="caption" sx={{ display: 'block', mt: 0.4, color: COLORS.muted, fontWeight: 700 }}>
                            {membershipLabel(row.membershipState)}
                          </Typography>
                        </TableCell>
                        <TableCell>{formatDate(row.paidAt)}</TableCell>
                        <TableCell sx={{ whiteSpace: 'nowrap' }}>
                          {row.membershipStartDate ? `${formatDate(row.membershipStartDate)} – ${formatDate(row.membershipEndDate)}` : '—'}
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 900 }}>{row.continuityNumber || '—'}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {totalPages > 1 && (
              <Box sx={{ py: 2, display: 'flex', justifyContent: 'center', borderTop: `1px solid ${COLORS.border}` }}>
                <Pagination
                  count={totalPages}
                  page={page + 1}
                  color="primary"
                  onChange={(_, nextPage) => {
                    const zeroBased = nextPage - 1;
                    setPage(zeroBased);
                    loadMembers(zeroBased, appliedFilters);
                  }}
                />
              </Box>
            )}
          </Paper>
        </Container>
      </Box>

      <JivandanDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </Layout>
  );
};

export default JivandanMembers;
