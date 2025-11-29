import BookingForm from '../../src/component/booking/BookingForm';

const Booking = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <BookingForm />
        </div>
      </div>
    </div>
  );
};

export default Booking;
