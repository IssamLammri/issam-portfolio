<?php

namespace App\Tests\Controller;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class ContactControllerTest extends WebTestCase
{
    public function testFormRequiresSessionToken(): void
    {
        $client = static::createClient();
        $client->request('GET', '/contact-token');
        self::assertResponseIsSuccessful();
        $response = $client->getResponse();
        self::assertTrue($response->headers->hasCacheControlDirective('no-store'));
        $token = json_decode($response->getContent(), true, flags: JSON_THROW_ON_ERROR)['token'];
        self::assertNotEmpty($token);

        $data = [
            'fullName' => 'Exemple',
            'email' => 'test@example.org',
            'subject' => 'Test',
            'message' => 'Validation',
        ];
        $client->request('POST', '/contact-me', ['contact' => $data]);
        self::assertResponseIsSuccessful();
        $result = json_decode($client->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
        self::assertFalse($result['success']);

        $data['_token'] = $token;
        $data['email'] = 'invalid';
        $client->request('POST', '/contact-me', ['contact' => $data]);
        self::assertResponseIsSuccessful();
        $result = json_decode($client->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
        self::assertFalse($result['success']);
        self::assertArrayHasKey('email', $result['errors']);
    }

    public function testContactRecordsAreNeverPublic(): void
    {
        $client = static::createClient();
        foreach (['/contact/', '/contact/1', '/contact/1/edit'] as $url) {
            $client->request('GET', $url);
            self::assertResponseStatusCodeSame(404);
        }
    }
}
