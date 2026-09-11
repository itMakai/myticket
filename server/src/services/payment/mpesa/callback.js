import prisma from '../../../config/db.js';

export const processMpesaCallback = async (callbackData) => {
  if (!callbackData || !callbackData.Body || !callbackData.Body.stkCallback) {
    throw new Error('Invalid callback data');
  }

  const stkCallback = callbackData.Body.stkCallback;
  const { ResultCode, CheckoutRequestID, CallbackMetadata } = stkCallback;

  let mpesaReceiptNumber = null;

  if (ResultCode === 0 && CallbackMetadata && CallbackMetadata.Item) {
    const receiptItem = CallbackMetadata.Item.find(item => item.Name === 'MpesaReceiptNumber');
    if (receiptItem) {
      mpesaReceiptNumber = receiptItem.Value;
    }
  }

  await prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findFirst({
      where: { checkoutRequestId: CheckoutRequestID }
    });

    if (!booking) {
      console.error(`Booking not found for CheckoutRequestID: ${CheckoutRequestID}`);
      return;
    }

    if (ResultCode === 0) {
      // Success
      await tx.booking.update({
        where: { id: booking.id },
        data: {
          paymentStatus: 'COMPLETED',
          status: 'CONFIRMED',
          transactionId: mpesaReceiptNumber
        }
      });
    } else {
      // Failed or cancelled
      await tx.booking.update({
        where: { id: booking.id },
        data: {
          paymentStatus: 'FAILED',
          status: 'CANCELLED'
        }
      });

      // Restore ticket sold count
      await tx.ticketType.update({
        where: { id: booking.ticketTypeId },
        data: {
          sold: { decrement: booking.quantity }
        }
      });
    }
  });
};
