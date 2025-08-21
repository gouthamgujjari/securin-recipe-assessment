import React from 'react';
import { Drawer, Typography, Divider, Table, TableBody, TableCell, TableRow, IconButton } from '@material-ui/core';
// You might need to install the icons package: npm install @material-ui/icons
import CloseIcon from '@material-ui/icons/Close'; 

const RecipeDrawer = ({ recipe, onClose }) => {
  const isOpen = Boolean(recipe);
  if (!recipe) return null;

  return (
    <Drawer anchor="right" open={isOpen} onClose={onClose}>
      <div style={{ width: '400px', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5">{recipe.title}</Typography>
          <IconButton onClick={onClose}><CloseIcon /></IconButton>
        </div>
        <Typography variant="subtitle1" color="textSecondary" gutterBottom>{recipe.cuisine}</Typography>
        <Divider style={{ margin: '20px 0' }} />
        <Typography variant="h6">Description</Typography>
        <Typography paragraph>{recipe.description}</Typography>
        <Typography variant="h6">Time</Typography>
        <p><b>Total Time:</b> {recipe.total_time} minutes</p>
        <p><b>Prep Time:</b> {recipe.prep_time} minutes</p>
        <p><b>Cook Time:</b> {recipe.cook_time} minutes</p>
        <Divider style={{ margin: '20px 0' }} />
        <Typography variant="h6">Nutrition Facts</Typography>
        <Table size="small">
          <TableBody>
            {recipe.nutrients && Object.entries(recipe.nutrients).map(([key, value]) => (
              <TableRow key={key}><TableCell><b>{key.replace(/([A-Z])/g, ' $1').trim()}</b></TableCell><TableCell>{value}</TableCell></TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Drawer>
  );
};

export default RecipeDrawer;