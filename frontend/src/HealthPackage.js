function HealthPackage({ healthPackage }) {
    return (
      <div>
        <h3>{healthPackage.name}</h3>
        <p>Price: {healthPackage.price} EGP</p>
        <p>Doctor Session Discount: {healthPackage.doctorSessionDiscount}%</p>
        <p>Medicine Discount: {healthPackage.medicineDiscount}%</p>
        <p>Family Member Discount: {healthPackage.familyMemberDiscount}%</p>
        {/* Add any other details you want to display */}
      </div>
    );
  }
  
  export default HealthPackage;