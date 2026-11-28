import React, { useState } from 'react';
import { Box, Paper, Tooltip, Typography } from '@mui/material';
import { VolunteerActivismRounded } from '@mui/icons-material';
import { usePortal } from '../portal/PortalContext';
import JivandanDialog from './JivandanDialog';

const JivandanFloatingButton = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { portalSlug } = usePortal();

  if (portalSlug !== 'tab1') return null;

  return (
    <>
      <Tooltip title="वार्षिक सदस्यता हेतु जीवन दान करें" placement="left" arrow>
        <Paper
          component="button"
          type="button"
          onClick={() => setOpen(true)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          elevation={10}
          aria-label="वार्षिक सदस्यता जीवन दान"
          sx={{
            position: 'fixed',
            right: { xs: 16, sm: 20 },
            bottom: { xs: 86, sm: 94 },
            zIndex: 9997,
            width: hovered ? { xs: 74, sm: 190 } : { xs: 68, sm: 74 },
            minHeight: 68,
            p: 0,
            border: '2px solid #1246b8',
            borderRadius: 3,
            overflow: 'hidden',
            cursor: 'pointer',
            background: '#fff',
            transition: 'width 220ms ease, transform 180ms ease, box-shadow 180ms ease',
            '&:hover': {
              transform: 'translateY(-3px)',
              boxShadow: '0 14px 30px rgba(18,70,184,0.28)',
            },
          }}
        >
          <Box sx={{ display: 'flex', height: '100%', minHeight: 68 }}>
            <Box
              sx={{
                width: 68,
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(180deg,#1246b8 0 36%,#ef3b14 36% 72%,#f5d52a 72% 100%)',
                color: '#fff',
              }}
            >
              <VolunteerActivismRounded sx={{ fontSize: 31, filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.2))' }} />
              <Typography sx={{ fontSize: '0.64rem', fontWeight: 900, lineHeight: 1.05, mt: 0.3 }}>
                जीवन दान
              </Typography>
            </Box>

            <Box
              sx={{
                width: hovered ? { xs: 0, sm: 116 } : 0,
                opacity: hovered ? { xs: 0, sm: 1 } : 0,
                px: hovered ? { xs: 0, sm: 1.2 } : 0,
                display: { xs: 'none', sm: 'flex' },
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                overflow: 'hidden',
                transition: 'all 220ms ease',
                bgcolor: '#fff',
              }}
            >
              <Typography sx={{ color: '#1246b8', fontWeight: 900, fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                वार्षिक सदस्यता
              </Typography>
              <Typography sx={{ color: '#ef3b14', fontWeight: 900, fontSize: '0.86rem', whiteSpace: 'nowrap' }}>
                जीवन दान
              </Typography>
              <Typography sx={{ color: '#7a6500', fontWeight: 800, fontSize: '0.67rem', whiteSpace: 'nowrap' }}>
                दुर्घटना सहयोग
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Tooltip>

      <JivandanDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default JivandanFloatingButton;
