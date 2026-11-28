import React, { useState } from 'react';
import { Box, Tooltip, Typography } from '@mui/material';
import JivandanDialog from './JivandanDialog';

/**
 * Home-page Jivandan CTA.
 *
 * This intentionally mirrors the approved three-band artwork:
 *   blue  -> वार्षिक सदस्यता
 *   red   -> जीवन दान
 *   yellow-> दुर्घटना सहयोग
 *
 * It reuses the existing JivandanDialog/payment flow. The older floating
 * button component is retained separately for future reuse.
 */
const JivandanHeroButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip
        title="वार्षिक सदस्यता हेतु जीवन दान करें"
        placement="bottom"
        arrow
      >
        <Box
          component="button"
          type="button"
          onClick={() => setOpen(true)}
          aria-label="वार्षिक सदस्यता जीवन दान दुर्घटना सहयोग"
          sx={{
            width: { xs: 210, sm: 250 },
            minWidth: { xs: 210, sm: 250 },
            p: 0,
            border: '1.5px solid #1747b8',
            borderRadius: '15px',
            overflow: 'hidden',
            bgcolor: '#ffffff',
            cursor: 'pointer',
            appearance: 'none',
            fontFamily: 'Poppins, Noto Sans Devanagari, Arial, sans-serif',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.18)',
            transition: 'transform 180ms ease, box-shadow 180ms ease, filter 180ms ease',
            '&:hover': {
              transform: 'translateY(-2px) scale(1.01)',
              boxShadow: '0 10px 26px rgba(18, 70, 184, 0.26)',
              filter: 'saturate(1.05)',
            },
            '&:focus-visible': {
              outline: '3px solid #fff',
              outlineOffset: '3px',
            },
          }}
        >
          {/* Blue top band */}
          <Box
            sx={{
              bgcolor: '#1246b8',
              color: '#fff',
              px: 1.1,
              py: { xs: 0.35, sm: 0.38 },
              textAlign: 'center',
            }}
          >
            <Typography
              sx={{
                fontWeight: 1000,
                fontSize: { xs: '0.76rem', sm: '0.82rem' },
                lineHeight: 1.05,
                letterSpacing: '0.01em',
                fontFamily: 'Noto Sans Devanagari, Poppins, Arial, sans-serif',
              }}
            >
              वार्षिक सदस्यता
            </Typography>
          </Box>

          {/* White separator / namaste strip */}
          <Box
            sx={{
              height: { xs: 12, sm: 14 },
              bgcolor: '#ffffff',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              '&::before, &::after': {
                content: '""',
                position: 'absolute',
                top: '50%',
                width: '32%',
                height: '1.5px',
                bgcolor: '#1246b8',
              },
              '&::before': { left: 7 },
              '&::after': { right: 7 },
            }}
          >
            <Typography
              component="span"
              aria-hidden="true"
              sx={{
                position: 'relative',
                zIndex: 1,
                px: 0.45,
                bgcolor: '#fff',
                fontSize: { xs: '0.72rem', sm: '0.78rem' },
                lineHeight: 1,
              }}
            >
              🙏
            </Typography>
          </Box>

          {/* Red centre ribbon */}
          <Box
            sx={{
              position: 'relative',
              bgcolor: '#ef3b14',
              color: '#fff',
              mx: 0.8,
              px: 0.8,
              py: { xs: 0.25, sm: 0.28 },
              clipPath: 'polygon(0 12%, 5% 0, 95% 0, 100% 12%, 96% 50%, 100% 88%, 95% 100%, 5% 100%, 0 88%, 4% 50%)',
              boxShadow: 'inset 0 0 0 2px rgba(255,220,0,0.55)',
            }}
          >
            <Typography
              sx={{
                fontWeight: 1000,
                fontSize: { xs: '0.98rem', sm: '1.05rem' },
                lineHeight: 1.05,
                textAlign: 'center',
                textShadow: '0 1px 2px rgba(0,0,0,.18)',
                fontFamily: 'Noto Sans Devanagari, Poppins, Arial, sans-serif',
              }}
            >
              जीवन दान
            </Typography>
          </Box>

          {/* Yellow bottom band */}
          <Box
            sx={{
              mt: 0.3,
              bgcolor: '#f6d52a',
              color: '#1246b8',
              px: 1.0,
              py: { xs: 0.28, sm: 0.32 },
              textAlign: 'center',
              position: 'relative',
              '&::before, &::after': {
                content: '""',
                position: 'absolute',
                top: '50%',
                width: { xs: 20, sm: 25 },
                height: '1.5px',
                bgcolor: '#d64620',
                opacity: 0.8,
              },
              '&::before': { left: 9 },
              '&::after': { right: 9 },
            }}
          >
            <Typography
              sx={{
                fontWeight: 1000,
                fontSize: { xs: '0.68rem', sm: '0.74rem' },
                lineHeight: 1.1,
                fontFamily: 'Noto Sans Devanagari, Poppins, Arial, sans-serif',
              }}
            >
              दुर्घटना सहयोग
            </Typography>
          </Box>
        </Box>
      </Tooltip>

      <JivandanDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default JivandanHeroButton;
