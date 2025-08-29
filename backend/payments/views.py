import os
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_checkout_session(request):
    # Stripe stub (replace with real implementation using stripe SDK)
    # Return a fake checkout URL when keys are not set.
    publishable = os.getenv('STRIPE_PUBLISHABLE_KEY', 'pk_test_xxx')
    return Response({
        'checkout_url': 'https://checkout.stripe.com/test-session',
        'publishable_key': publishable,
        'note': 'Stripe is stubbed for demo. Add real product/prices server-side.'
    })
