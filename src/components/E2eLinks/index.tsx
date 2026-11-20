import {useEffect} from 'react';
import {Linking} from 'react-native';
import {useNavigate} from 'react-router-native';
import {useCoachContext} from '../../providers/coach.provider';
import PathRoutes from '../../routers/paths';

// End-to-end tests (B27), debug builds only: the emulator cannot scan the QR code that prepares
// the device, so the test opens coachdigital://e2e/school?data=<content of the QR code> and the
// app does what the scan does. The link is declared in android/app/src/debug only.
const E2eLinks: React.FC = () => {
  const navigate = useNavigate();
  const {selectSchool} = useCoachContext();

  useEffect(() => {
    const open = async (url: string | null) => {
      const match = url?.match(/^coachdigital:\/\/e2e\/school\?data=(.+)$/);
      if (!match) {
        return;
      }
      try {
        const school = JSON.parse(decodeURIComponent(match[1]));
        if (school?.id && school?.name && school?.schoolKey) {
          await selectSchool(school);
          navigate(PathRoutes.syncDetails, {replace: true});
        }
      } catch {}
    };
    Linking.getInitialURL().then(open);
    const subscription = Linking.addEventListener('url', event =>
      open(event.url),
    );
    return () => subscription.remove();
  }, [navigate, selectSchool]);

  return null;
};

export default E2eLinks;
