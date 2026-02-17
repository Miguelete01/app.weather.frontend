import { Grid, Typography } from '@mui/material';
import { grey } from '@mui/material/colors';
import BasicLoader from '../components/loaders/BasicLoader';

type Props = {
	children: JSX.Element | JSX.Element[] | string;
	isLoading: boolean;
	areThereItems: boolean;
	noItemsLabel?: string | JSX.Element;
	LoadingComponent?: JSX.Element;
	loadingPadding?: string;
};

function HandleLoadingState({
	children,
	areThereItems,
	isLoading,
	noItemsLabel = 'No se han encontrado registros',
	loadingPadding = '4rem',
	LoadingComponent = <BasicLoader />,
}: Props) {
	return (
		<Grid container size={12}>
			{isLoading && LoadingComponent}

			{!isLoading && !areThereItems && (
				<Grid
					container
          size={12}
					justifyContent="center"
					alignItems="center"
					sx={{ p: loadingPadding }}
				>
					<Typography
						component="div"
						sx={{
              fontSize: '2rem',
              color: grey[800],
              fontWeight: 700,
            }}
					>
						{noItemsLabel}
					</Typography>
				</Grid>
			)}

			{!isLoading && areThereItems && children}
		</Grid>
	);
}

export default HandleLoadingState;
